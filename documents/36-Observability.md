# 36 — Observability

## Purpose

Assess the ability to understand the system's behaviour in the field: what signals exist,
what is missing, and what a proportionate observability layer would look like for a
privacy-first local extension.

## Overview

Observability is **minimal by design**. There is no telemetry, no metrics backend, no
distributed tracing and no log aggregation. The only runtime signal is a single
activation log line. User-facing errors are surfaced in the UI and in typed statuses,
which are useful for support but not aggregated.

## Detailed sections

### 1. Current signals

| Signal | Where | Persistence | Audience |
|---|---|---|---|
| Activation log | `extension.ts` `console.log` | VS Code developer console | Developer |
| UI error messages | Webview panels | Session | User |
| Typed statuses | `ExecutionResult.status`, AI error kinds | Payload only | UI/support |
| Compiler diagnostics | `CompileOutcome.diagnostics` | Returned/persisted in history | User |
| Benchmark results | UI/report export | User file | User |
| Test results | Vitest output | CI logs | Maintainer |
| CI logs | GitHub Actions | 90 days (default) | Maintainer |
| Git history/changelog | Repository | Permanent | Maintainer |

### 2. What is absent

| Capability | Status |
|---|---|
| Metrics (counters, histograms) | None |
| Distributed tracing | None |
| Structured logs | None |
| Output channel / log level | None |
| Crash reporting | None |
| Usage analytics | None |
| Health endpoint | None (no server) |
| Alerting | None |
| Session replay | None |
| Feature flags | None |

### 3. Why absence is partly intentional

- Privacy-first positioning; no data leaves the machine.
- No backend to receive telemetry.
- Small user base and educational context.
- Secrets and code are sensitive; telemetry would need careful redaction.

However, absence also means:

- Regressions are discovered by users, not maintainers.
- Toolchain failure rates are unknown.
- AI provider error distribution is unknown.
- Performance in the field is unmeasured.

### 4. Proportionate observability design

A privacy-preserving design could be:

```mermaid
flowchart LR
  EXT[Extension host] --> LOCAL[Local metrics buffer]
  LOCAL --> SUMMARY[User-visible health summary]
  LOCAL -->|opt-in, aggregated| EXPORT[JSON export / issue template]
  EXT --> CH[VS Code Output Channel]
  CH --> USER[User can attach to bug report]
```

Principles:

1. **Local first.** Buffer metrics in memory/state; never send automatically.
2. **Opt-in sharing.** Export a redacted diagnostic bundle on request.
3. **No code or secrets.** Counts of errors and versions only.
4. **Transparent.** Show exactly what the bundle contains.

### 5. Suggested metrics (local)

| Metric | Type | Value |
|---|---|---|
| Activation success/failure | counter | reliability |
| Dashboard opens | counter | engagement |
| Toolchain detected/not | gauge | support |
| Compile outcomes by status | counter | reliability |
| Execution statuses | counter | reliability |
| AI provider errors by kind | counter | support |
| Retrieval no-answer rate | counter | AI quality |
| Trace generation duration | histogram | performance |
| Benchmark cancellations | counter | UX |
| State normalisation events | counter | data health |

### 6. Suggested log design

- One VS Code `LogOutputChannel` named "DAA Companion".
- Levels: error, warn, info, debug, trace.
- Default info; user can raise via setting.
- Structured fields (event, duration, status), never source code or keys.
- Correlation id per request.

See [37-Logging.md](./37-Logging.md).

### 7. Support workflow today

1. User reports an issue.
2. Maintainer asks for: VS Code version, OS, GCC/GDB presence, exact error text.
3. User reproduces; error appears in UI.
4. Maintainer inspects code/tests.

This works but is slow. A diagnostic export would shorten it.

### 8. Observability gaps by area

| Area | Gap | Impact |
|---|---|---|
| Activation | Only a console line | Hard to debug startup |
| Toolchain | No aggregate failure data | Unknown setup friction |
| Execution | Statuses not aggregated | Unknown timeout/crash rates |
| AI | Error kinds not aggregated | Provider issues invisible |
| Performance | No timings | Regressions undetected |
| Persistence | No corruption counter | Silent data issues |
| Rendering | No error boundary | Blank UI without report |

### 9. Priority actions

| Priority | Action |
|---|---|
| P0 | Add an Output Channel with structured, redacted logs |
| P0 | Add a "Copy diagnostic information" command |
| P1 | Add a webview error boundary with a reportable message |
| P1 | Add local counters for toolchain/execution/AI outcomes |
| P2 | Add opt-in aggregated export |
| P2 | Add performance timings in development builds |
| P3 | Evaluate privacy-preserving telemetry if a backend ever exists |

### 10. Acceptance criteria for observability

1. A user can produce a redacted diagnostic bundle in one action.
2. No key, source code or stdin/stdout content is included by default.
3. Errors carry a stable code/kind.
4. Maintainers can see activation and toolchain failures from reports.
5. Logs are off by default at debug level.

## Code References

| Signal | File |
|---|---|
| Activation log | `src/extension/extension.ts` |
| Error payloads | `src/extension/{playground,practice,ai}/message-handler.ts` |
| Execution status | `src/core/execution/ExecutionService.ts` |
| AI error kinds | `src/core/ai/AIProvider.ts` |
| Diagnostics | `src/core/compiler/CompilerDiagnostics.ts` |
| CI logs | `.github/workflows/*.yml` |

## Related Files

- `documents/37-Logging.md`
- `documents/38-Monitoring.md`
- `documents/29-Security.md`
- `documents/41-Risk-Assessment.md`

## Dependencies

VS Code Output Channel API (not currently used). No external observability vendor.

## Recommendations

Add local, opt-in observability rather than third-party telemetry. Start with an Output
Channel and a diagnostic copy command.

## Future Improvements

- Structured event schema shared by host and webview.
- Local dashboard of health counters.
- Anonymous aggregate reporting only with explicit consent.

## See also

- [37-Logging.md](./37-Logging.md)
- [38-Monitoring.md](./38-Monitoring.md)
