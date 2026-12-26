# 06 — Technical Requirements Document (TRD)

## Purpose

To define the technical requirements, framework choices and engineering standards
for the Hack The Algorithms repository.

## Overview

The TRD is the technical counterpart of the PRD. Related: PRD
(`05-Product-Requirements-Document-PRD.md`), Software Architecture
(`07-Software-Architecture.md`), Backend Architecture
(`11-Backend-Architecture.md`).

## Detailed Sections

### 6.1 Architecture and infrastructure requirements

- VS Code extension host + webview React architecture.
- esbuild dual-context build producing `dist/extension.js` (CJS, node18, external
  `vscode`) and `dist/webview.js` (IIFE, browser, es2020, automatic JSX).
- Strict TypeScript (`strict`, `noUnusedLocals`, `noUnusedParameters`,
  `noEmitOnError`).

### 6.2 Framework and library choices

| Requirement | Choice | Evidence |
|---|---|---|
| Language | TypeScript 5.7 | `package.json`, `tsconfig.json` |
| UI | React 18.3 | `package.json`, `src/webview/App.tsx` |
| State | React hooks/context-level state | `src/webview/hooks/*` |
| Styling | Design tokens + inline styles via `src/webview/components/Theme.ts` | token module |
| Charts | recharts | declared (see §Technical Debt — usage) |
| Diagrams | d3 | declared (see §Technical Debt — usage) |

### 6.3 API design requirements

- Message protocol typed in `src/shared/constants/index.ts`:
  - `WEBVIEW_MESSAGE_TYPES`: `LOAD_ALGORITHMS`, `LOAD_ALGORITHM_DETAIL`,
    `OPEN_ALGORITHM`, `SEARCH_ALGORITHMS`, `FILTER_BY_CATEGORY`,
    `REQUEST_PRACTICAL_FILE`
  - `PLAYGROUND_MESSAGES`, `PRACTICE_MESSAGES`, `AI_MESSAGES` grouped enums
    with webview→host and host→webview payloads.
- Handshake: webview posts `DAA_WEBVIEW_READY` and requests data via
  `GET_ALGORITHMS` / `GET_ALGORITHM_DETAIL`; host answers `ALGORITHMS_DATA` /
  `ALGORITHM_DETAIL`; deep links via `OPEN_VIEW`.

### 6.4 Database requirements

No external database; local persistence via VS Code `globalState` /
`workspaceState` (learning data) and SecretStorage (AI credentials), versioned
with `LEARNING_DATA_VERSION = 1` and `DataMigrationService`.

### 6.5 Authentication and authorization requirements

- AI credentials: VS Code SecretStorage only; never webview, workspace files or logs.
- External context consent flag: `daaCompanion.ai.allowExternalContext`.

### 6.6 Performance, security, maintainability requirements

- Benchmark runs: warm-up, repeated trials, output validation, cancellation,
  timeouts, per-algorithm input limits.
- Webview CSP: `default-src 'none'; style-src 'self' 'unsafe-inline'; script-src
  'nonce-…'; img-src 'self' data:` with per-load random nonce.
- Process isolation: no shell execution, unique temp working dirs, output caps,
  argument validation.

### 6.7 Testing strategy requirement

Vitest unit suite (`tests/unit/**`) + VS Code test harness (`test/**`).

### 6.8 DevOps / CI requirements

Three workflows: `ci.yml` (typecheck, lint, compile, test), `test.yml` (plus VSIX
packaging validation), `release.yml` (validate → publish to marketplace on
release).

## Code References

- `tsconfig.json`, `esbuild.js`, `vitest.config.ts`, `.github/workflows/*`.

## Related Files

- [07-Software-Architecture.md](./07-Software-Architecture.md),
  [10-Frontend-Architecture.md](./10-Frontend-Architecture.md),
  [11-Backend-Architecture.md](./11-Backend-Architecture.md).

## Dependencies

- TypeScript, React, esbuild, VS Code API, Vitest, ESLint, Prettier.

## Recommendations

- Continue strict TS enforcement; adopt a single ESLint flat config.

## Future Improvements

- Introduce a typed message envelope (discriminated union) instead of string types.

---

**Evidence used:** `tsconfig.json`, `esbuild.js`, `vitest.config.ts`,
`.github/workflows/ci.yml`, `package.json`.

**Unable to determine from repository:** load-testing baselines, cloud
infrastructure sizing.
