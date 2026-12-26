# 27 — Deployment Guide

## Purpose

To describe how to build, package, validate and publish the extension.

## Overview

The deployment pipeline is GitHub Actions based; local build commands are defined
in `package.json`.

## Detailed Sections

### 27.1 Local build

```bash
npm install
npm run compile        # node esbuild.js
npm run watch          # node esbuild.js --watch
npm run check-types
npm run lint
npm run test
npm run package        # vsce package
```

### 27.2 Artifacts

- `dist/extension.js` (+ sourcemap) — host bundle, CJS, node18, external `vscode`.
- `dist/webview.js` (+ sourcemap) — webview bundle, IIFE, browser, es2020, automatic JSX.
- `dist/daa-learning-companion-<version>.vsix` — packaged extension.

### 27.3 Release process

- `.github/workflows/release.yml`: on GitHub release published (or manual
  dispatch) → validate job (typecheck, lint, compile, test, `vsce package
  --no-dependencies`) → publish job (`vsce publish --no-dependencies --no-update-rc`,
  secret `VSCE_PAT`, GitHub environment `marketplace`).

```mermaid
graph LR
    DEV["Developer"] --> CI["CI Pipeline"]
    CI --> VSIX["VSIX Package"]
    VSIX --> PUB["VS Code Marketplace"]
```

## Code References

- `esbuild.js`, `.github/workflows/release.yml`, `package.json`.

## Related Files

- [28-CICD.md](./28-CICD.md).

## Dependencies

- Node 22, VSIX tooling.

## Recommendations

- Gate publish on marketplace environment approval.

## Future Improvements

- Automated smoke tests in VS Code test harness before publish.

---

**Evidence used:** `esbuild.js`, `.github/workflows/release.yml`, `package.json`.

---

**Unable to determine from repository:** production hosting targets.
