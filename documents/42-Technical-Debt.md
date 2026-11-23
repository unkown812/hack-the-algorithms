# 42 — Technical Debt

## Purpose

Inventory technical debt with evidence, impact, effort and priority. Debt here includes
code structure, dependencies, configuration, testing, documentation and platform gaps.

## Overview

The codebase is well-typed and modular for its size, but carries debt from rapid phase
delivery: duplicate configs, unused dependencies, large facade files, central routers,
missing integration tests and documentation drift.

## Detailed sections

### 1. Debt summary

| Category | Items | High | Medium | Low |
|---|---:|---:|---:|---:|
| Dependencies | 4 | 0 | 2 | 2 |
| Configuration | 3 | 0 | 2 | 1 |
| Architecture | 5 | 1 | 3 | 1 |
| Code quality | 5 | 0 | 4 | 1 |
| Testing | 4 | 2 | 2 | 0 |
| Documentation | 3 | 0 | 2 | 1 |
| Performance | 2 | 0 | 2 | 0 |
| Accessibility | 3 | 0 | 2 | 1 |
| Platform | 2 | 0 | 1 | 1 |

### 2. Dependency debt

| ID | Item | Evidence | Impact | Effort | Priority |
|---|---|---|---|---|---|
| DEP-1 | `d3` declared, unused | no import in `src/` | supply chain, size | S | P2 |
| DEP-2 | `recharts` declared, unused | no import | same | S | P2 |
| DEP-3 | `lucide-react` declared, unused | no import | same | S | P2 |
| DEP-4 | `tailwindcss` declared, no pipeline | no config/import | confusion, size | S | P2 |
| DEP-5 | No audit/SAST in CI | workflows | security drift | S | P1 |

### 3. Configuration debt

| ID | Item | Evidence | Impact | Effort | Priority |
|---|---|---|---|---|---|
| CFG-1 | Duplicate ESLint configs | `.eslintrc.json` + `eslint.config.mjs` | confusion | S | P2 |
| CFG-2 | Lint excludes tests | `eslint.config.mjs` ignores `test/**` only; script targets `src` | test code unlinted | S | P2 |
| CFG-3 | No `.nvmrc`/Node engine | package.json | contributor drift | S | P3 |
| CFG-4 | Two test folders (`test/`, `tests/`) | repo | confusion | S | P2 |

### 4. Architecture debt

| ID | Item | Evidence | Impact | Effort | Priority |
|---|---|---|---|---|---|
| ARC-1 | Central message router with three sets | `commands/index.ts` | grows per phase | M | P1 |
| ARC-2 | Hand-written view switch and allow-list | `App.tsx` | drift (onboarding bug) | S | P1 |
| ARC-3 | `PracticeService` facade (538 LOC) | file | multiple reasons to change | L | P2 |
| ARC-4 | Two question stores | `ApprovedQuestionService`, `QuestionDraftService` | ownership ambiguity | M | P2 |
| ARC-5 | Synchronous compile blocks host | `GCCCompiler` | responsiveness | M | P1 |

### 5. Code quality debt

| ID | Item | Evidence | Impact | Effort | Priority |
|---|---|---|---|---|---|
| CQ-1 | `CodePlaygroundPage` 954 LOC | file | maintainability | L | P1 |
| CQ-2 | `AIAssistant` 745 LOC | file | maintainability | L | P1 |
| CQ-3 | Hardcoded colours remain | components | theme/contrast | M | P2 |
| CQ-4 | Duplicate `VariableInspector` names | visualization/debugging | import mistakes | S | P2 |
| CQ-5 | Inbound payloads cast to types | handlers | robustness | M | P1 |
| CQ-6 | `status_result` odd field | `practice/types.ts` | clarity | S | P3 |

### 6. Testing debt

| ID | Item | Evidence | Impact | Effort | Priority |
|---|---|---|---|---|---|
| TST-1 | Integration scaffold is a sample | `test/extension.test.js` | no activation coverage | M | P0 |
| TST-2 | No E2E | tests | cross-module regressions | L | P1 |
| TST-3 | No coverage thresholds | config | unknown gaps | S | P2 |
| TST-4 | Toolchain matrix missing | CI | platform bugs | M | P1 |

### 7. Documentation debt

| ID | Item | Evidence | Impact | Effort | Priority |
|---|---|---|---|---|---|
| DOC-1 | Roadmap phase numbering conflicts | `docs/ROADMAP.md` | confusion | S | P1 |
| DOC-2 | TRD claims Tailwind/Lucide | `docs/TRD.md` | false expectations | S | P1 |
| DOC-3 | Architecture doc missing Phase 8/onboarding | `docs/ARCHITECTURE.md` | onboarding | S | P2 |
| DOC-4 | Two doc sets | `docs/`, `documents/` | competing sources | M | P1 |

### 8. Performance debt

| ID | Item | Evidence | Impact | Effort | Priority |
|---|---|---|---|---|---|
| PERF-1 | Sync compile | `spawnSync` | host stall | M | P1 |
| PERF-2 | No worker for traces/benchmarks | renderer | UI stall | L | P2 |
| PERF-3 | No memoisation/virtualisation | components | re-render cost | M | P2 |

### 9. Accessibility debt

| ID | Item | Evidence | Impact | Effort | Priority |
|---|---|---|---|---|---|
| A11Y-1 | No focus management on view change | `App.tsx` | keyboard UX | S | P1 |
| A11Y-2 | Charts/array lack alternatives | components | screen readers | M | P1 |
| A11Y-3 | Contrast unaudited | Theme.ts | readability | M | P2 |
| A11Y-4 | No reduced-motion | playback | motion sensitivity | S | P2 |

### 10. Platform debt

| ID | Item | Evidence | Impact | Effort | Priority |
|---|---|---|---|---|---|
| PLT-1 | No workspace-trust declaration | `package.json` | security | S | P0 |
| PLT-2 | macOS GDB limitation | `GDBAdapter` | debugging unavailable | L | P2 |
| PLT-3 | First workspace folder only | `program-storage.ts` | multi-root confusion | S | P3 |

### 11. Prioritised payoff plan

```mermaid
flowchart LR
  P0[P0: trust gate, activation test] --> P1[P1: router/view refactor, async compile, a11y P1, doc fixes]
  P1 --> P2[P2: dep pruning, page splits, coverage, contrast]
  P2 --> P3[P3: naming, multi-root, LLDB]
```

| Sprint | Items |
|---|---|
| 1 (release-blocking) | PLT-1, TST-1, TST-4, CFG-4 |
| 2 | ARC-1, ARC-2, ARC-5, CQ-5, DOC-1, DOC-4 |
| 3 | CQ-1, CQ-2, A11Y-1, A11Y-2, DEP-1..4 |
| 4 | ARC-3, ARC-4, TST-2/3, PERF-2/3 |
| 5 | Remaining low-priority items |

### 12. Debt prevention rules

1. No new dependency without an import and a justification.
2. One lint config, one test-folder convention.
3. New message types require protocol tests.
4. New pages require a route table entry (no manual allow-list).
5. New charts require a text alternative.
6. Docs updated in the same PR as behaviour changes.

## Code References

See evidence column; key files:
`package.json`, `eslint.config.mjs`, `.eslintrc.json`, `src/extension/commands/index.ts`,
`src/webview/App.tsx`, `src/core/practice/PracticeService.ts`,
`src/webview/pages/CodePlaygroundPage.tsx`, `src/webview/pages/AIAssistant.tsx`.

## Related Files

- `documents/41-Risk-Assessment.md`
- `documents/43-Known-Issues.md`
- `documents/44-Improvement-Roadmap.md`

## Dependencies

None; internal assessment.

## Recommendations

Execute the five-sprint payoff plan, starting with trust gating and the activation test.

## Future Improvements

- Automated debt tracking (lint rules, dependency checks).
- Architecture fitness functions in CI.

## See also

- [41-Risk-Assessment.md](./41-Risk-Assessment.md)
- [44-Improvement-Roadmap.md](./44-Improvement-Roadmap.md)
- [48-Coding-Standards.md](./48-Coding-Standards.md)
