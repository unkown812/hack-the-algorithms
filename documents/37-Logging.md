# 37 — Logging

## Purpose

Document the current logging behaviour, what must never be logged, and a recommended
structured logging design for support and debugging.

## Overview

The extension has **one explicit log statement**: an activation message written to the
extension host console. There is no Output Channel, no log levels, no structured fields
and no persistent log file. Errors are communicated through UI messages and typed
protocol payloads rather than logs.

## Detailed sections

### 1. Current state

| Item | Status |
|---|---|
| `console.log` calls in `src/` | 1 (`extension.ts` activation) |
| `console.error/warn` calls in `src/` | 0 |
| VS Code Output Channel | None |
| Log levels | None |
| File logging | None |
| Structured logging | None |
| Correlation ids | Request ids exist for AI only |
| Log redaction | Not applicable yet |

Evidence: `grep -rn "console\\." src` returns the activation line plus one string
mention of "console" in a compiler diagnostic message.

### 2. Where diagnostics currently surface

| Diagnostic | Surface |
|---|---|
| Compiler messages | `DiagnosticsPanel` in the playground |
| Execution status/output | Console panel |
| Debug errors | Debug controls/state |
| Practice errors | `PRACTICE_ERROR` message |
| AI errors | `AI_ERROR` with human-readable text |
| Activation | Developer console only |
| Test failures | Vitest/CI output |

### 3. What must never be logged

| Data | Reason |
|---|---|
| API keys / `VSCode-PAT` | Credential compromise |
| Full source code | User privacy |
| stdin/stdout/stderr contents | May contain sensitive data |
| Learning data payloads | Behavioural privacy |
| Absolute file paths (default) | May reveal identity/project names |
| Conversation contents | Privacy |

### 4. Recommended logging architecture

```mermaid
flowchart LR
  EVT[Events] --> RED[Redactor]
  RED --> LOG[Structured logger]
  LOG --> CH[VS Code LogOutputChannel]
  LOG --> BUF[In-memory ring buffer]
  BUF --> DIAG[Diagnostic export]
  DIAG --> USER[User attaches to issue]
```

Components:

1. **Logger facade** with levels (`error`, `warn`, `info`, `debug`, `trace`).
2. **Event schema**: `{ ts, level, area, event, status?, durationMs?, requestId? }`.
3. **Redactor**: strips keys, code, output, paths.
4. **Ring buffer**: last N events for diagnostic export.
5. **Output Channel**: user-visible, level-controlled via setting.

### 5. Event catalogue (proposed)

| Area | Event | Fields |
|---|---|---|
| activation | `activate.start` / `activate.done` | durationMs |
| panel | `panel.open` / `panel.dispose` | view |
| compiler | `compiler.detect` | available, versionFamily |
| compile | `compile.finish` | success, durationMs, diagnosticCount |
| execute | `execute.finish` | status, durationMs, truncated |
| debug | `debug.start` / `debug.stop` | reason |
| practice | `quiz.start` / `quiz.submit` | questionCount, mode |
| challenge | `challenge.submit` | status, passed, total |
| ai | `ai.request` / `ai.response` / `ai.error` | provider, kind, durationMs, streamed |
| storage | `storage.normalize` | repairedFields (count) |
| export | `report.export` | format |

No content fields.

### 6. Log levels and defaults

| Level | Default | Use |
|---|---|---|
| error | on | Failures requiring attention |
| warn | on | Degraded behaviour |
| info | on | Lifecycle events |
| debug | off | Detailed flow |
| trace | off | Payload shapes (redacted) |

A setting (`daaCompanion.logLevel`) would be needed; none exists today.

### 7. Error messages as logs

Current error text is user-facing and often actionable (e.g., provider errors). This is
good for UX but insufficient for support because it is not aggregated or timestamped.
Recommended pattern:

```ts
log.error('ai.error', { provider, kind, requestId });
post({ type: AI_MESSAGES.AI_ERROR, payload: { message: describe(error) } });
```

### 8. Security considerations

1. Never interpolate an API key into a message.
2. Never log raw provider responses at info level.
3. Redact file paths unless debug is enabled and the user opted in.
4. Cap log entry size.
5. Avoid logging at high frequency in loops (counters instead).

### 9. Implementation plan

| Step | Change | Effort |
|---|---|---|
| 1 | Add `Logger` with OutputChannel | S |
| 2 | Add lifecycle/compile/execute/AI events | M |
| 3 | Add redaction tests | S |
| 4 | Add diagnostic export command | M |
| 5 | Add log level setting | S |
| 6 | Add ring buffer | S |

### 10. Acceptance criteria

1. Logs contain no secrets, code or program output.
2. A user can export the last N events.
3. Every error path emits one structured event.
4. Debug/trace are opt-in.
5. Logging does not throw or block.

## Code References

| Concern | File |
|---|---|
| Activation log | `src/extension/extension.ts` |
| Error post paths | `src/extension/ai/message-handler.ts` and other handlers |
| Compiler diagnostics | `src/core/compiler/CompilerDiagnostics.ts` |
| Execution status | `src/core/execution/ExecutionService.ts` |

## Related Files

- `documents/36-Observability.md`
- `documents/38-Monitoring.md`
- `documents/29-Security.md`

## Dependencies

VS Code `LogOutputChannel` (available since 1.74; engine is 1.85). No logging library.

## Recommendations

Introduce structured, redacted logging behind an Output Channel and offer a diagnostic
export. Do not add remote log shipping.

## Future Improvements

- Correlated request timelines.
- Log-based local health summary.
- Automated redaction regression tests.

## See also

- [36-Observability.md](./36-Observability.md)
- [38-Monitoring.md](./38-Monitoring.md)
