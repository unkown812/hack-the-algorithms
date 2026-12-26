# 08 — System Architecture

## Purpose

To describe the deployed system context and end-to-end system behavior.

## Overview

Deployed artifact: VSIX (`dist/daa-learning-companion-0.6.4.vsix`) published to the
VS Code Marketplace; built with esbuild dual bundles.

## Detailed Sections

### 8.1 System context

```mermaid
graph LR
    VS["Visual Studio Code"] --- EXT["Extension Host"]
    VS --- WEB["Webview React"]
    EXT --- GCC["Local GCC / GDB"]
    EXT --- WS["Workspace .c files"]
    WEB ---|"postMessage"| EXT
```

### 8.2 Runtime components.

| Component | Tech | Role |
|---|---|---|
| Extension host | Node 18 CJS | Commands, panels, orchestration |
| Webview | React IIFE | Pages/components/hooks |
| AI providers | TS classes | local, local-llm, openai, gemini |
| Toolchain | System GCC/GDB | Compile/debug |

## Code References

- `esbuild.js`, `.github/workflows/release.yml`, `src/extension/extension.ts`.

## Related Files

- [07-Software-Architecture.md](./07-Software-Architecture.md),
  [27-Deployment-Guide.md](./27-Deployment-Guide.md).

## Dependencies

- VS Code Marketplace, local toolchain.

## Recommendations

- Add automated marketplace validation.

## Future Improvements

- Pre-release distribution pipeline.

---

**Evidence used:** `esbuild.js`, `.github/workflows/release.yml`.

**Unable to determine from repository:** production hosting and uptime targets.
