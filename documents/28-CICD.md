# 28 — CI/CD

## Purpose

Document the continuous integration and delivery pipeline: workflows, triggers, steps,
gates, artefacts, secrets and gaps.

## Overview

Three GitHub Actions workflows exist:

| Workflow | File | Trigger | Purpose |
|---|---|---|---|
| CI | `.github/workflows/ci.yml` | push/PR to `master`/`main` | Validate and test |
| Test | `.github/workflows/test.yml` | push/PR + manual | Validate, test **and package VSIX** |
| Release | `.github/workflows/release.yml` | published release + manual | Validate, then publish |

All run on `ubuntu-latest` with Node 22 and npm cache.

## Detailed sections

### 1. Pipeline

```mermaid
flowchart LR
  subgraph CI[ci.yml]
    A1[checkout] --> A2[npm ci] --> A3[check-types] --> A4[lint] --> A5[compile] --> A6[tests]
  end
  subgraph TEST[test.yml]
    B1[checkout] --> B2[npm ci] --> B3[check-types] --> B4[lint] --> B5[compile] --> B6[tests] --> B7[vsce package]
  end
  subgraph REL[release.yml]
    C1[validate job] --> C2[publish job]
  end
  A6 -. same steps .-> B6
```

### 2. Workflow details

#### `ci.yml`

```yaml
on: push/pull_request → master, main
jobs.build-and-test:
  runs-on: ubuntu-latest
  steps:
    checkout@v4
    setup-node@v4 (node 22, npm cache)
    npm ci
    npm run check-types
    npm run lint
    npm run compile
    npm run test
```

No artefact upload, no caching of `dist`, no matrix.

#### `test.yml`

Same as CI plus:

```yaml
npx vsce package --no-dependencies -o dist/daa-learning-companion-validation.vsix
```

Adds `workflow_dispatch`. The VSIX is not uploaded as an artefact.

#### `release.yml`

Two jobs:

1. **validate** — same validation plus VSIX packaging. Runs on `release: published` and
   `workflow_dispatch`.
2. **publish** — `needs: validate`, `if: github.event_name == 'release'`, environment
   `marketplace`, runs `npx vsce publish --no-dependencies --no-update-rc` with
   `secrets.VSCE_PAT`.

Permissions: `contents: write`.

### 3. Gates

| Gate | Enforced by | Blocking |
|---|---|---|
| Type check | `tsc --noEmit` | Yes |
| Lint | ESLint | Yes |
| Build | esbuild | Yes |
| Unit tests | Vitest | Yes |
| VSIX packaging | vsce | test/release only |
| Dependency audit | — | **No** |
| Coverage threshold | — | **No** |
| Integration/E2E | — | **No** |
| Clean install | — | **No** |

### 4. Secrets and environments

| Secret | Workflow | Scope |
|---|---|---|
| `VSCE_PAT` | `release.yml` publish | `marketplace` environment |
| `GITHUB_TOKEN` | implicit | default |

No other secrets are used. Provider API keys are never in CI; provider tests are mocked.

### 5. Caching and performance

- npm cache via `actions/setup-node` `cache: npm`.
- No build cache, no test sharding.
- Expected duration: dependency install + ~40 s type/lint/build + Vitest suite.

### 6. Failure handling

| Failure | Behaviour |
|---|---|
| Type error | Job fails at check-types |
| Lint error | Job fails at lint |
| Test failure | Job fails; output in log |
| Packaging failure | test/release validate fails |
| Publish failure | publish job fails; release remains without artefact |
| Missing PAT | publish fails with authentication error |

No retries, notifications or Slack integration.

### 7. Duplication and drift

`ci.yml` is a strict subset of `test.yml`. Both trigger on the same events, so every
push runs the suite twice. Recommendation: delete `ci.yml` or make it a reusable
workflow called by `test.yml`.

### 8. Missing pipeline capabilities

| Capability | Status | Impact |
|---|---|---|
| OS matrix (Windows/macOS) | Missing | Toolchain bugs undetected |
| Node version matrix | Missing | Engine drift |
| Coverage reporting | Missing | Unknown blind spots |
| Artefact retention | Missing | No downloadable VSIX from CI |
| Dependency scanning | Missing | Supply-chain risk |
| Secret scanning | Missing | Accidental key commits |
| CodeQL/SAST | Missing | Security regressions |
| Integration tests | Missing | Activation/deep-link regressions |
| Release notes automation | Missing | Manual changelog discipline |

### 9. Recommended target pipeline

```mermaid
flowchart TB
  PR[Pull request] --> L[Lint + types]
  L --> U[Unit tests + coverage]
  U --> B[Build + package]
  B --> A[Upload VSIX artefact]
  A --> M{OS matrix}
  M --> W[Windows: GCC detection]
  M --> X[macOS: clang/GDB note]
  M --> N[Linux: full toolchain]
  N --> S[Security: audit + CodeQL]
  S --> R[Release gate]
  R --> P[Publish]
```

### 10. Verification commands

```bash
npm ci
npm run check-types
npm run lint
npm run compile
npm test
npx vsce package --no-dependencies
```

These match the workflows; run locally before pushing.

## Code References

- `.github/workflows/ci.yml`
- `.github/workflows/test.yml`
- `.github/workflows/release.yml`
- `package.json` scripts
- `vitest.config.ts`

## Related Files

- `documents/27-Deployment-Guide.md`
- `documents/39-Testing-Strategy.md`
- `documents/41-Risk-Assessment.md`
- `docs/PHASE_8_AUDIT_REPORT.md`

## Dependencies

GitHub Actions runners, npm registry, Marketplace API, `VSCE_PAT`.

## Recommendations

1. Remove the duplicate `ci.yml` or reuse the same workflow.
2. Upload the VSIX as a build artefact.
3. Add a Windows/macOS matrix for toolchain tests.
4. Add `npm audit` and CodeQL.
5. Add coverage reporting with a modest threshold.
6. Add a clean-install verification job.

## Future Improvements

- Pre-release tagging and Marketplace pre-release channel.
- Signed provenance.
- Nightly E2E against a real VS Code instance.

## See also

- [27-Deployment-Guide.md](./27-Deployment-Guide.md)
- [39-Testing-Strategy.md](./39-Testing-Strategy.md)
- [40-Manual-Test-Cases.md](./40-Manual-Test-Cases.md)
