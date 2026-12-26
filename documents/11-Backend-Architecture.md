# 11 — Backend Architecture

## Purpose

To document the backend-equivalent architecture inside the VS Code extension host.

## Overview

The "backend" is the extension host module of the same VS Code extension. It owns
all Node-side services.

## Detailed Sections

### 11.1 Backend modules

| Area | Files | Responsibility |
|---|---|---|
| AI message handling | `src/extension/ai/message-handler.ts` | ASK_ASSISTANT, cancel, conversations, editor hand-off |
| Playground routing | `src/extension/playground/message-handler.ts` | compile/run/debug/test/save |
| Practice routing | `src/extension/practice/message-handler.ts` | quiz/challenge/practical/progress |
| Services | `src/extension/services/*` | algorithm service, program storage, etc. |
| Providers | `src/extension/providers/*` | toolchain provider glue |

### 11.2 Execution model

All process launches occur in the extension host (Node child process), not the
webview.

```mermaid
graph LR
    WH["Webview"] -->|"Messages"| EH["Extension Host"]
    EH -->|"Commands / Services"| CORE["Core Services"]
```

## Code References

- `src/extension/extension.ts`, `src/extension/ai/message-handler.ts`,
  `src/extension/playground/message-handler.ts`.

## Related Files

- [07-Software-Architecture.md](./07-Software-Architecture.md),
  [13-API-Documentation.md](./13-API-Documentation.md).

## Dependencies

- Node child processes, VS Code API.

## Recommendations

- Keep handlers thin; delegate to core services.

## Future Improvements

- Out-of-process execution engine for long-running compiles.

---

**Evidence used:** `src/extension/**`, `src/core/execution/**`.

**Unable to determine from repository:** server-side services (the product has
none).
