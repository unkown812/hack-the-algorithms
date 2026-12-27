# 21 — High-Level Design

## Purpose

To describe high-level design: system context, module interfaces, deployment view.

## Overview

Combines context and module-level design into an executive technical view.

## Detailed Sections

### 21.1 High-level architecture

Host + webview split; core domain; shared contracts; VS Code runtime.

### 21.2 Interfaces

- Webview→host messages (typed constants).
- AI provider interface (`AIProvider`).

```mermaid
graph TD
    subgraph HOST["VS Code Extension Host"]
        CMD["src/extension/commands"]
        CORE["src/core/*"]
    end
    subgraph WEB["VS Code Webview"]
        APP["src/webview/App.tsx"]
    end
    SHARED["src/shared/*"]
    APP <-->|"postMessage"| CMD
    CMD <--> CORE
    SHARED --> CMD
    SHARED --> APP
```

## Code References

- `src/shared/constants/index.ts`, `src/core/ai/AIProvider.ts`.

## Related Files

- [07-Software-Architecture.md](./07-Software-Architecture.md),
  [20-Low-Level-Design.md](./20-Low-Level-Design.md).

## Dependencies

- VS Code API.

## Recommendations

- Evolve to typed interfaces.

## Future Improvements

- Formal SDK for host↔webview.

---

**Evidence used:** `src/shared/constants/index.ts`, `src/core/ai/AIProvider.ts`.
