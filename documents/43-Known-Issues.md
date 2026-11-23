# 43 — Known Issues

## Purpose

List verified defects, limitations and documentation inconsistencies, with severity,
evidence, impact and workaround. Only issues supported by repository evidence are
included.

## Overview

Issues are grouped into defects, limitations, documentation drift and unverified areas.
Severity reflects user impact, not effort.

## Detailed sections

### 1. Defects

| ID | Severity | Issue | Evidence | Impact | Workaround |
|---|---|---|---|---|---|
| BUG-01 | High | `OPEN_VIEW` allow-list omits `onboarding`, so the onboarding deep link is dropped | `src/webview/App.tsx` `navigableViews`; host queues `view:'onboarding'` | `DAA Companion: Onboarding` may open the dashboard instead | Use the dashboard quick action |
| BUG-02 | Medium | Explorer tree algorithm click passes `arguments: [id]` to `openDashboard`, which ignores arguments | `src/extension/providers/index.ts`; `commands/index.ts` `openDashboard(context, openView?)` | Clicking an algorithm opens the dashboard, not its detail | Use the Library |
| BUG-03 | Medium | No workspace-trust gate for execution | no `isTrusted`/`capabilities` | Code runs in untrusted workspaces | Avoid running untrusted code |
| BUG-04 | Medium | Compilation blocks the extension host | `spawnSync` in `GCCCompiler` | UI can stall during slow compiles | Wait; prefer small files |
| BUG-05 | Low–Medium | `AlgorithmExplorerItem` tooltip includes raw id | `providers/index.ts` | Cosmetic | — |
| BUG-06 | Low | Duplicate test-folder conventions (`test/` vs `tests/`) | repo | Contributor confusion | Follow `tests/unit` for new tests |
| BUG-07 | Low | `PracticalSession.status_result` field naming | `practice/types.ts` | Confusing serialisation | Ignore; use `status` |

### 2. Limitations (by design)

| ID | Limitation | Evidence | Notes |
|---|---|---|---|
| LIM-01 | Execution is not sandboxed | `docs/SECURITY.md` | Timeout ≠ isolation |
| LIM-02 | Only C is supported for compile/run | `playground/types.ts` | C99/C11/C17 |
| LIM-03 | Only 7 algorithms have visualisations | registry + generators | Other categories empty |
| LIM-04 | macOS debugging depends on GDB | `GDBAdapter` | Often unavailable; no LLDB path |
| LIM-05 | Mock exams are conversational, not auto-scored | `docs/PHASE8_REPORT.md` | Practice only |
| LIM-06 | Visualisation playback commands use a fixed vocabulary | AI visualisation assistant | Not general NLP |
| LIM-07 | Offline AI quality bounded by bundled corpus | README/report | Local provider |
| LIM-08 | Conversations are in-memory only | `AIConversationManager` | Lost on host restart |
| LIM-09 | One webview panel | `dashboardPanel` singleton | No side-by-side |
| LIM-10 | Program storage uses first workspace folder | `program-storage.ts` | Multi-root limitation |
| LIM-11 | Desktop-only (Node/VS Code APIs) | `esbuild.js`, code | No web extension host |
| LIM-12 | No cross-device sync | local state | Export/import only |

### 3. Accessibility issues

| ID | Issue | Evidence | Severity |
|---|---|---|---|
| A11Y-01 | Charts and array visualisation lack text alternatives | components | Medium |
| A11Y-02 | No focus management on view change | `App.tsx` | Medium |
| A11Y-03 | Breakpoint gutter likely pointer-only | `CodeEditor.tsx` | Medium |
| A11Y-04 | Status updates not announced | no `aria-live` | Medium |
| A11Y-05 | Contrast not audited in light theme | `Theme.ts` | Medium |
| A11Y-06 | Reduced-motion not honoured | `useVisualization` | Low |

### 4. Performance issues

| ID | Issue | Evidence | Severity |
|---|---|---|---|
| PERF-01 | Synchronous compile blocks host | `GCCCompiler` | Medium |
| PERF-02 | Large traces run on UI thread | generators/`useVisualization` | Medium |
| PERF-03 | No virtualisation for long lists | components | Low at current size |
| PERF-04 | Charts re-render without memoisation | complexity components | Low |

### 5. Documentation drift

| ID | Issue | Evidence | Correction |
|---|---|---|---|
| DOC-01 | `docs/ROADMAP.md` labels Phase 8 as "Practice & Assessment Extensions" | file vs CHANGELOG/PHASE8 report | Use CHANGELOG numbering |
| DOC-02 | `docs/PRD.md` lists quizzes as future | file | Implemented in 0.4.0 |
| DOC-03 | `docs/TRD.md` claims Tailwind CSS and Lucide icons | file | Neither imported |
| DOC-04 | `docs/ARCHITECTURE.md` omits Phase 8/onboarding/AI details in places | file | This suite supersedes |
| DOC-05 | `docs/PHASE_8_AUDIT_REPORT.md` mixes "open" and "done" statuses for docs | file | This suite is current |
| DOC-06 | README says "Phase 4/5/6/7 complete" but no Phase 3 version bump | CHANGELOG | Cosmetic |

### 6. Configuration issues

| ID | Issue | Evidence | Impact |
|---|---|---|---|
| CFG-01 | Two ESLint configs | root | Confusion |
| CFG-02 | Unused runtime dependencies | `package.json` | Size/supply chain |
| CFG-03 | No Node engine pin | `package.json` | Contributor drift |
| CFG-04 | No `capabilities.untrustedWorkspaces` | `package.json` | Security |

### 7. Unverified areas

| ID | Area | Why unverified |
|---|---|---|
| UNV-01 | Clean VSIX install/activation | No CI clean-install job |
| UNV-02 | Real GCC/GDB on Windows/macOS | No OS matrix |
| UNV-03 | Marketplace publication | No run evidence |
| UNV-04 | Accessibility with assistive tech | No audit |
| UNV-05 | Large-workspace state size | No tests |
| UNV-06 | Streaming under real provider latency | Unit tests only |
| UNV-07 | Report save dialog across OSes | Manual only |

### 8. Issue triage guidance

| Severity | Definition | Response |
|---|---|---|
| Critical | Data loss, security exploit, cannot activate | Immediate fix/hotfix |
| High | Core workflow broken (navigation, compile, quiz) | Next patch |
| Medium | Degraded UX or missing guard | Next minor |
| Low | Cosmetic/confusing | Backlog |

### 9. Recommended fix order

1. BUG-01 (onboarding deep link) and BUG-02 (tree click) — small, user-visible.
2. BUG-03 (workspace trust) — security.
3. BUG-04 (async compile) — responsiveness.
4. A11Y-02/A11Y-04 — accessibility basics.
5. Documentation corrections (DOC-01..05).

## Code References

- `src/webview/App.tsx`
- `src/extension/commands/index.ts`
- `src/extension/providers/index.ts`
- `src/core/compiler/GCCCompiler.ts`
- `src/core/ai/AIConversationManager.ts`
- `src/core/playground/types.ts`
- `package.json`, `docs/*`

## Related Files

- `documents/41-Risk-Assessment.md`
- `documents/42-Technical-Debt.md`
- `documents/44-Improvement-Roadmap.md`

## Dependencies

None.

## Recommendations

Fix BUG-01/02 immediately (low effort, high visibility), then gate execution on
workspace trust.

## Future Improvements

- Add issue templates with environment fields.
- Track regressions with automated tests per bug.

## See also

- [41-Risk-Assessment.md](./41-Risk-Assessment.md)
- [44-Improvement-Roadmap.md](./44-Improvement-Roadmap.md)
- [50-Changelog-Summary.md](./50-Changelog-Summary.md)
