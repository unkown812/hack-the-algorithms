# 27 — Deployment Guide

## Purpose

Explain how to build, package, verify, publish and roll back the extension. There is no
server deployment; the deliverable is a `.vsix` and a Marketplace listing.

## Overview

| Stage | Tool | Output |
|---|---|---|
| Install deps | `npm ci` | `node_modules/` |
| Validate | `tsc --noEmit`, ESLint | exit status |
| Test | Vitest | pass/fail |
| Build | esbuild | `dist/extension.js`, `dist/webview.js` |
| Package | `@vscode/vsce` | `.vsix` |
| Publish | `vsce publish` (CI) | Marketplace listing |
| Install | VS Code UI/CLI | local extension |

## Detailed sections

### 1. Preconditions

- Node 18+ (CI uses 22), npm.
- Access to the repository and, for publishing, a Marketplace publisher account
  (`ukown812`) and a PAT with Marketplace scope.
- Version in `package.json` matches `CHANGELOG.md`.

### 2. Local release build

```bash
npm ci
npm run check-types
npm run lint
npm test
npm run compile
npx vsce package --no-dependencies -o dist/daa-learning-companion-0.6.4.vsix
```

`--no-dependencies` is correct because esbuild bundles runtime dependencies. `vscode`
is external.

### 3. Verify the package

```bash
# Inspect contents
unzip -l dist/daa-learning-companion-0.6.4.vsix

# Install into a clean profile (recommended)
code --install-extension dist/daa-learning-companion-0.6.4.vsix --force
```

Checklist:

1. Extension appears as "Hack The Algorithms".
2. `DAA Companion: Open Dashboard` activates the panel.
3. Six header modules navigate.
4. Library lists seven algorithms.
5. Visualiser produces a trace.
6. Playground reports GCC status or an actionable hint.
7. Practice opens and a quiz can start.
8. AI assistant opens offline; settings show local provider.
9. Light and dark themes render.
10. Uninstall/reinstall preserves global learning data.

### 4. Publishing

The repository's release workflow publishes on a published GitHub release, or can be
dispatched manually (validation only).

```mermaid
flowchart LR
  TAG[GitHub release published] --> V[validate job]
  V --> T[types/lint/test/compile/package]
  T --> P[publish job]
  P --> M[vsce publish --no-dependencies]
  M --> MK[Marketplace]
```

Required secret: `VSCE_PAT` in the `marketplace` environment.

Manual equivalent:

```bash
npx vsce publish --no-dependencies --no-update-rc
```

### 5. Versioning policy

- Semantic versioning: `MAJOR.MINOR.PATCH`.
- Current: `0.6.4` (pre-1.0, minor bumps per phase).
- Update `CHANGELOG.md` with a dated section.
- Tag the release to match the version.

### 6. Package contents

`.vscodeignore` excludes `src/`, `tests/`, `test/`, configs, workflows, maps and
TypeScript declarations. Included: `dist/`, `media/`, `resources/`, `README.md`,
`CHANGELOG.md`, `LICENSE`, `package.json`.

Reported artefact: 33 files, ~297 KB (`docs/PHASE8_REPORT.md`).

### 7. Rollback

| Scenario | Action |
|---|---|
| Bad release | Publish a patched version; Marketplace does not support unpublish-by-version cleanly |
| Emergency | `vsce unpublish ukown812.hack-the-algorithms` (removes listing — last resort) |
| User-level | Install the previous `.vsix` with `--force` |
| Data compatibility | Learning data is versioned; downgrades are not explicitly handled |

Keep the last known-good `.vsix` archived.

### 8. Release checklist

| # | Check | Evidence |
|---|---|---|
| 1 | Types clean | CI log |
| 2 | Lint clean | CI log |
| 3 | Unit tests pass | CI log |
| 4 | Bundle builds | `dist/` |
| 5 | VSIX packages | artefact |
| 6 | Clean install activates | manual |
| 7 | Deep links work | manual |
| 8 | Toolchain flows tested on ≥1 OS | manual |
| 9 | Changelog/version updated | files |
| 10 | Security limitations documented | Marketplace copy |
| 11 | Dependency audit | `npm audit` |
| 12 | Release workflow dry-run | Actions log |

Current status: 1–5 verified locally per `docs/PHASE8_REPORT.md`; 6–12 partially open.

### 9. Marketplace listing requirements

- Icon (`media/icon.png`) — present.
- Repository, bugs, homepage URLs — present.
- README with feature description — present.
- Licence — MIT.
- Categories/keywords — present.
- No bundled secrets or telemetry — confirmed by inspection.

### 10. Post-release operations

- Monitor GitHub issues for activation/toolchain failures.
- Collect VS Code version and OS in bug reports.
- Keep a support note about GCC/GDB requirements.
- No server dashboards exist; monitoring is repository-based (see
  [38-Monitoring.md](./38-Monitoring.md)).

## Code References

| Concern | File |
|---|---|
| Package metadata | `package.json` |
| Build | `esbuild.js` |
| Package excludes | `.vscodeignore` |
| Release automation | `.github/workflows/release.yml` |
| Validation workflow | `.github/workflows/test.yml` |
| Release report | `docs/PHASE8_REPORT.md` |

## Related Files

- `documents/26-Environment-Configuration.md`
- `documents/28-CICD.md`
- `documents/43-Known-Issues.md`
- `docs/RELEASE_GUIDE.md`

## Dependencies

`@vscode/vsce`, Marketplace publisher account, `VSCE_PAT`, GitHub Actions.

## Recommendations

1. Run the release workflow in validation-only mode before the first public publish.
2. Add `npm audit --omit=dev` to the release gate.
3. Archive each `.vsix` with checksums.
4. Add an automated clean-install smoke test.
5. State GCC/GDB and macOS debugging limits in the listing.

## Future Improvements

- Pre-release channel with separate versioning.
- Signed releases / provenance attestation.
- Automated rollback via version pinning guidance.

## See also

- [28-CICD.md](./28-CICD.md)
- [38-Monitoring.md](./38-Monitoring.md)
- [41-Risk-Assessment.md](./41-Risk-Assessment.md)
