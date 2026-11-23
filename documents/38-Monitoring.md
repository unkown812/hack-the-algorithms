# 38 — Monitoring

## Purpose

Describe what is monitored today (very little), what can be monitored without a backend,
and a realistic monitoring plan for a local-first VS Code extension.

## Overview

There is **no runtime monitoring**: no uptime checks, no error aggregation, no dashboards,
no alerts. The only continuous monitoring is CI pass/fail on GitHub Actions. Health is
otherwise inferred from user reports and manual checks.

## Detailed sections

### 1. Current monitoring surface

| Surface | Monitored? | Mechanism |
|---|---|---|
| CI pipeline | Yes | GitHub Actions status |
| Unit tests | Yes | Vitest exit code |
| Type/lint/build | Yes | CI steps |
| Extension runtime | No | — |
| Toolchain availability | No | — |
| AI provider health | Manual only | "Test connection" in settings |
| Marketplace listing | No | Publisher dashboard (external) |
| Performance | No | — |
| Data integrity | No | — |

### 2. Why there is no runtime monitoring

- No server or telemetry endpoint.
- Privacy-first design.
- No analytics dependency (verified: no telemetry code).
- Single-user local execution.

This is a deliberate trade-off, not an oversight. The gap is that maintainers learn about
failures only through issues.

### 3. CI monitoring

```mermaid
flowchart LR
  PUSH[Push/PR] --> CI[ci.yml / test.yml]
  CI -->|pass| OK[Green]
  CI -->|fail| NOTIFY[GitHub notifications]
  RELEASE[Release] --> REL[release.yml]
  REL -->|pass| PUB[Published]
  REL -->|fail| ALERT[Release blocked]
```

Recommended additions:

- Upload VSIX artefacts for inspection.
- Publish JUnit/coverage summaries.
- Enable branch protection requiring checks.
- Add a scheduled weekly run to detect dependency drift.

### 4. Local health checks (manual today)

| Check | How | Frequency |
|---|---|---|
| Extension activates | Open dashboard | Each release |
| GCC detected | Playground compiler status | Each release |
| GDB works | Start debugging | Each release |
| AI local provider answers | Ask a question | Each release |
| External provider test | Settings → Test | When configured |
| Data persists | Restart VS Code | Each release |
| Export/import works | Progress actions | Each release |

These are captured in [40-Manual-Test-Cases.md](./40-Manual-Test-Cases.md).

### 5. Proposed local monitoring

A lightweight, privacy-preserving approach:

1. **Health command** (`DAA Companion: Run Diagnostics`) that checks:
   - VS Code version and extension version
   - GCC presence/version/smoke test
   - GDB presence
   - AI provider configuration validity (without sending data)
   - Storage readability and version
2. **Local counters** for compile/execute/AI outcomes (see
   [36-Observability.md](./36-Observability.md)).
3. **Diagnostic bundle export** for issues.
4. **Startup self-check** that warns (does not block) on missing toolchain.

### 6. Alerting

| Alert | Feasible today | Approach |
|---|---|---|
| CI failure | Yes | GitHub notifications |
| Release failure | Yes | GitHub notifications |
| Runtime crash | No | Requires telemetry |
| Toolchain failure spike | No | Requires aggregate data |
| AI outage | No | Provider-side status/manual |

For a local extension, "alerting" realistically means repository notifications and
monitoring provider status pages.

### 7. Service-level objectives (proposed, not implemented)

| SLO | Target | Measurement |
|---|---|---|
| Activation success | ≥ 99% | Local counters (opt-in) |
| Compile success with valid code | ≥ 95% | Local counters |
| Execution completes or times out cleanly | 100% | Statuses |
| AI request returns within timeout | ≥ 95% | Provider timings |
| No data loss on restart | 100% | Manual tests |

Without instrumentation these are aspirational.

### 8. Marketplace monitoring

| Signal | Where | Cadence |
|---|---|---|
| Installs | Publisher dashboard | Weekly |
| Ratings/reviews | Marketplace | Weekly |
| Issues | GitHub | Continuous |
| Uninstall reasons | Not available | — |
| Crash reports | Not available | — |

### 9. Monitoring gaps and risks

| Gap | Risk |
|---|---|
| No runtime error aggregation | Regressions persist unnoticed |
| No toolchain telemetry | Setup friction invisible |
| No performance data | Slow paths unknown |
| No data-corruption signal | Silent state issues |
| No dependency monitoring | Security drift |
| CI not proven in a fresh run | Release uncertainty |

### 10. Recommended plan

| Priority | Action |
|---|---|
| P0 | Add a diagnostics command with toolchain/storage checks |
| P0 | Enable branch protection on CI checks |
| P1 | Add local outcome counters and diagnostic export |
| P1 | Add scheduled dependency/security scan |
| P2 | Publish a support matrix and known-issues page |
| P2 | Track Marketplace/GitHub metrics manually |
| P3 | Evaluate consent-based aggregate telemetry |

### 11. Health check output (proposed)

```
DAA Companion diagnostics
- Extension: 0.6.4
- VS Code: 1.xx.x
- OS: linux x64
- GCC: found (/usr/bin/gcc) version 13.2.0, smoke test passed
- GDB: found (/usr/bin/gdb) version 14.1
- Learning data: version 1, 12 attempts, readable
- Program storage: workspace (.daa-playground/programs), 3 programs
- AI: provider=local, no key required, streaming=on
```

No code, keys or outputs included.

## Code References

| Concern | File |
|---|---|
| Activation | `src/extension/extension.ts` |
| Toolchain detection | `src/core/compiler/CompilerDetector.ts` |
| AI provider test | `src/extension/services/AIProviderManager.ts` |
| Storage version | `src/core/storage/LearningDataStore.ts` |
| CI workflows | `.github/workflows/*.yml` |

## Related Files

- `documents/36-Observability.md`
- `documents/37-Logging.md`
- `documents/27-Deployment-Guide.md`
- `documents/40-Manual-Test-Cases.md`

## Dependencies

GitHub Actions notifications, Marketplace publisher dashboard, local toolchain.

## Recommendations

Implement a diagnostics command and local counters; do not add remote telemetry without
explicit consent and a clear privacy statement.

## Future Improvements

- Local health dashboard.
- Opt-in aggregate reliability reporting.
- Automated weekly smoke run against a packaged VSIX.

## See also

- [36-Observability.md](./36-Observability.md)
- [37-Logging.md](./37-Logging.md)
- [40-Manual-Test-Cases.md](./40-Manual-Test-Cases.md)
