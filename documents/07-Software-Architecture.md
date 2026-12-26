# 07 — Software Architecture

## Purpose

To describe the software architecture of the Hack The Algorithms repository:
layers, responsibilities, module boundaries and cross-cutting concerns.

## Overview

The system follows a **host / webview split** architecture:

- **Extension host** (`src/extension/`): Node.js process; commands, panels, routing,
  process orchestration, AI credentials, persistence.
- **Webview** (`src/webview/`): React UI; communicates over VS Code postMessage.
- **Core** (`src/core/`): framework-agnostic domain logic.
- **Shared** (`src/shared/`): constants, types, utilities.

## Detailed Sections

### 7.1 Architectural principles

1. No arbitrary code execution in the visualizer (deterministic trace generators).
2. Long computations run in the extension host.
3. Privacy by design for AI context.
4. Evidence over fiction for counters/timings.

### 7.2 Layered view

```mermaid
graph TD
    subgraph HOST["VS Code Extension Host"]
        CMD["src/extension/commands"]
        SVC["src/extension/services"]
        CORE["src/core/*"]
        STORE["src/core/storage"]
        SEC["SecretStorage"]
    end
    subgraph WEB["VS Code Webview"]
        APP["src/webview/App.tsx"]
        PAGES["src/webview/pages/*"]
        COMPS["src/webview/components/*"]
        HOOKS["src/webview/hooks/*"]
    end
    SHARED["src/shared/*"]
    APP <-->|"postMessage"| CMD
    CMD <--> CORE
    COMPS --> HOOKS
    HOOKS --> CORE
    SHARED --> CMD
    SHARED --> APP
```

### 7.3 Module map

| Module | Responsibility | Key files |
|---|---|---|
| Algorithms | Registry | `src/core/algorithms/registry.ts` |
| Visualization | Traces & playback | `src/core/visualization/engine/*`, `generators/*` |
| Complexity | Analysis suite | `src/core/complexity/**` |
| Execution | Compiler/runtime | `src/core/compiler/**`, `src/core/execution/**` |
| Debugging | GDB adapter | `src/core/debugging/**` |
| Playground | Programs, templates, tests | `src/core/playground/**` |
| Practice | Assessments | practice/questions/quizzes/challenges/practicals/progress/achievements/bookmarks |
| AI | Assistant | `src/core/ai/**` |
| Storage | Persistence | `src/core/storage/**` |

## Code References

- `src/extension/extension.ts`, `src/extension/commands/index.ts`,
  `src/webview/App.tsx`, `src/shared/constants/index.ts`.

## Related Files

- [08-System-Architecture.md](./08-System-Architecture.md),
  [09-Application-Architecture.md](./09-Application-Architecture.md),
  [22-Component-Documentation.md](./22-Component-Documentation.md).

## Dependencies

- VS Code Extension API, React, Node.

## Recommendations

- Introduce typed message union schemas.

## Future Improvements

- Formal provider plugin interface.

---

**Evidence used:** `src/extension/**`, `src/webview/App.tsx`, `src/shared/constants/index.ts`.

**Unable to determine from repository:** enterprise integration patterns.
