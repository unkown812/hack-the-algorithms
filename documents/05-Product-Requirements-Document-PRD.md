# 05 — Product Requirements Document (PRD)

## Purpose

Define the product vision, users, functional and non-functional requirements,
acceptance criteria and release scope for DAA Learning Companion, reconciling the
original `docs/PRD.md` with what the repository actually implements.

## Overview

DAA Learning Companion is an offline-first VS Code extension for learning Design and
Analysis of Algorithms. It combines reference content, deterministic visualisation, a
real C toolchain, complexity measurement, assessment and an optional AI tutor.

The original `docs/PRD.md` described Phases 1–2 and listed quizzes as "future". The
product has since shipped Phases 4–8. This PRD supersedes that document and records the
implemented reality; where the original and code disagree, code wins.

## Detailed sections

### 1. Vision

> A student should be able to move from an algorithm's idea to its execution, its C
> implementation, its measured behaviour and an exam-style question without leaving
> VS Code — and understand every number they see.

### 2. Problem statement

Algorithm learning fragments across notes, visualisers, IDEs, online judges and chat
assistants. Each switch loses context and hides the relationship between theory and
observed behaviour. Existing visualisers often simulate rather than compile; AI answers
often assert results without evidence.

### 3. Goals and objectives

| ID | Goal | Objective (measurable) |
|---|---|---|
| G-1 | Unify the learning loop | Every algorithm id links theory, code, trace, analysis and practice |
| G-2 | Make execution observable | Deterministic trace with step-level explanations and counters |
| G-3 | Teach real tooling | Compile and run with local GCC; debug with GDB |
| G-4 | Separate evidence classes | Theoretical, instrumented, estimated, measured never merged |
| G-5 | Support exam preparation | Quizzes, 23 challenges, 10 practicals, viva, mock exams |
| G-6 | Protect privacy | Offline default; explicit consent for external AI context |
| G-7 | Remain operable | No backend; local state only |

### 4. Target users and personas

#### Persona A — "Practical-week Priya" (undergraduate)

- **Context:** DAA lab tomorrow; needs Kruskal's algorithm with sample input/output,
  complexity and viva answers.
- **Needs:** Practical paper, runnable C, expected output, quick revision.
- **Success:** Completes a practical and answers viva questions without leaving VS Code.
- **Product fit:** Practicals, playground, viva bank, visualiser.

#### Persona B — "Exam-mode Arjun" (candidate)

- **Context:** Two weeks to finals; weak in dynamic programming and complexity.
- **Needs:** Timed quizzes, weak-topic detection, revision list, explanations.
- **Success:** Improves topic accuracy across repeated attempts.
- **Product fit:** Practice centre, progress dashboard, recommendations, AI tutor.

#### Persona C — "Measured Maya" (self-taught developer)

- **Context:** Knows Big-O but distrusts hand-wavy claims.
- **Needs:** Instrumented counts, fair comparisons, exported reports.
- **Success:** Reproduces growth curves and explains discrepancies.
- **Product fit:** Complexity analyzer, performance lab, comparison lab, reports.

#### Persona D — "Lab-floor Lakshmi" (teaching assistant)

- **Context:** Demonstrates sorting and debugging to a class.
- **Needs:** Reliable stepping, breakpoints, variable inspection, no setup friction.
- **Success:** Demonstrates a bug and its fix live.
- **Product fit:** Visualiser, playground, GDB debugger, diagnostics.

#### Persona E — "Offline Omar" (privacy-sensitive learner)

- **Context:** Restricted network; cannot use cloud AI.
- **Needs:** Explanations without network; local data ownership.
- **Success:** Uses the tutor and exports progress locally.
- **Product fit:** Local knowledge provider, local LLM option, JSON export.

### 5. Success metrics and KPIs

No telemetry exists in the repository. The following KPIs are proposed for a future,
consent-based measurement layer (see [36-Observability.md](./36-Observability.md)):

| KPI | Definition | Proposed target |
|---|---|---|
| First-value time | Install → first algorithm detail opened | < 3 minutes |
| Loop adoption | Users visiting ≥ 4 modules | ≥ 25% |
| Practice completion | Users finishing ≥ 1 quiz | ≥ 40% |
| Challenge acceptance | Accepted / attempted submissions | ≥ 50% |
| Report export | Users exporting ≥ 1 complexity report | ≥ 10% |
| Offline usage | Sessions with local provider only | ≥ 70% |
| Playground viability | Users with usable GCC | ≥ 80% |

### 6. Features (implemented)

| ID | Feature | Status | Primary modules |
|---|---|---|---|
| F-01 | Algorithm library (7 algorithms, search/filter) | Shipped | `core/algorithms`, `pages/AlgorithmLibrary` |
| F-02 | Algorithm detail (theory, pseudocode, complexity, C) | Shipped | `pages/AlgorithmDetail`, `core/code-data` |
| F-03 | Deterministic visualisation with playback | Shipped | `core/visualization`, `pages/AlgorithmVisualizer` |
| F-04 | Input playground (manual/random/preset) | Shipped | `components/visualization/InputEditor` |
| F-05 | Complexity analyzer with derivations | Shipped | `core/complexity/analyzer` |
| F-06 | Instrumented operation counting | Shipped | `core/complexity/counters` |
| F-07 | Space analysis | Shipped | `core/complexity/space` |
| F-08 | Performance lab and growth charts | Shipped | `benchmarking`, `pages/PerformanceLabPage` |
| F-09 | Algorithm comparison lab | Shipped | `comparison`, `pages/AlgorithmComparisonPage` |
| F-10 | Complexity reports (MD/CSV/JSON) | Shipped | `reports`, host `EXPORT_REPORT` |
| F-11 | C playground with templates | Shipped | `core/playground`, `pages/CodePlaygroundPage` |
| F-12 | GCC detection and compilation | Shipped | `core/compiler` |
| F-13 | Educational diagnostics | Shipped | `CompilerDiagnostics.ts` |
| F-14 | Local execution with stdin/stdout/stderr | Shipped | `core/execution` |
| F-15 | GDB debugging (breakpoints, stepping, variables) | Shipped | `core/debugging` |
| F-16 | Execution tracing to visualiser | Shipped | `core/tracing`, `components/execution` |
| F-17 | Test cases and comparison modes | Shipped | `core/testing` |
| F-18 | Saved programs and execution history | Shipped | `extension/services/program-storage` |
| F-19 | Practice centre hub | Shipped | `pages/PracticePage` |
| F-20 | Question bank (79 questions, 10 categories) | Shipped | `core/questions` |
| F-21 | Quiz engine with three modes and presets | Shipped | `core/quizzes`, `pages/QuizPage` |
| F-22 | 23 coding challenges with hidden tests | Shipped | `core/challenges` |
| F-23 | 10 practicals, 27 viva, 4 mock exams | Shipped | `core/practicals` |
| F-24 | Progress dashboard and statistics | Shipped | `core/progress`, `pages/LearningProgressPage` |
| F-25 | Achievements (10 rules) and bookmarks | Shipped | `core/achievements`, `core/bookmarks` |
| F-26 | Versioned local persistence with export/import | Shipped | `core/storage` |
| F-27 | AI assistant with four providers | Shipped | `core/ai`, `extension/ai` |
| F-28 | Seven explanation modes | Shipped | `core/ai/prompts`, `types` |
| F-29 | Editor code actions (7 commands) | Shipped | `extension/commands`, `core/ai/features` |
| F-30 | Streaming and cancellation | Shipped | providers, `AIService` |
| F-31 | Semantic + keyword retrieval | Shipped | `AIRetrievalService`, `AIEmbeddingIndex` |
| F-32 | Question generation review workflow | Shipped | `QuestionDraftService`, `AIQuestionReview` |
| F-33 | Learning advisor and roadmap | Shipped | `features/LearningAdvisor` |
| F-34 | Unified navigation header | Shipped | `components/AppHeader` |
| F-35 | Onboarding (7 modules) | Shipped | `pages/OnboardingPage` |
| F-36 | Light/dark theme via VS Code tokens | Shipped | `components/Theme.ts` |
| F-37 | Webview CSP with random nonce | Shipped | `extension/commands/index.ts` |
| F-38 | CI test and release workflows | Shipped | `.github/workflows` |

### 7. Functional requirements

#### FR-1 Library and detail

- FR-1.1 The library shall list all registered algorithms and support text search and
  category filtering (`searchAlgorithms`).
- FR-1.2 A detail page shall display theory, problem statement, approach, pseudocode,
  complexity, use cases and related algorithms.
- FR-1.3 Empty categories shall be discoverable but shall not fabricate content.

#### FR-2 Visualisation

- FR-2.1 Traces shall be deterministic for identical input and configuration.
- FR-2.2 Playback shall support play, pause, next, previous, restart, first/last and
  speed 0.25×–4×.
- FR-2.3 Each step shall show array state, explanation, variables, counters and the
  current pseudocode line.
- FR-2.4 Invalid input shall produce a clear validation message and no trace.
- FR-2.5 The timeline shall remain responsive for large traces (windowed rendering).

#### FR-3 Complexity

- FR-3.1 Theoretical, instrumented, estimated and measured values shall be labelled and
  never combined into a single figure.
- FR-3.2 Operation counts shall be produced by instrumented execution, not derived from
  Big-O.
- FR-3.3 Benchmarks shall warm up, repeat trials, validate output and honour timeouts.
- FR-3.4 Reports shall include methodology and data-classification labels.

#### FR-4 Playground

- FR-4.1 Compilation shall use an argument array, never a shell string.
- FR-4.2 Diagnostics shall include severity, location, explanation and suggestion.
- FR-4.3 Execution shall capture stdout/stderr separately with caps and timeout.
- FR-4.4 Cancellation shall terminate the process tree.
- FR-4.5 Debugging shall expose breakpoints, stepping, variables and call stack.
- FR-4.6 Saved programs shall persist as `.c` files in the workspace when a folder is
  open, otherwise in global storage.

#### FR-5 Practice

- FR-5.1 A solution to a coding challenge shall be accepted only if every hidden and
  public test passes.
- FR-5.2 Quiz scoring shall be transparent and negative marking optional (default off).
- FR-5.3 Progress statistics shall be derived from recorded events.
- FR-5.4 Progress data shall be exportable, importable, resettable and migratable.
- FR-5.5 AI-generated questions shall require explicit approval and shall never modify
  the verified bank.

#### FR-6 AI assistant

- FR-6.1 The default provider shall require no key and no network.
- FR-6.2 Credentials shall never reach the webview, settings, logs or workspace.
- FR-6.3 User-selected context shall be withheld from external providers without consent.
- FR-6.4 Answers shall be validated for fabricated execution/measurement claims.
- FR-6.5 Requests shall be cancellable; streaming shall be optional.

#### FR-7 Integration

- FR-7.1 Deep links shall not be lost during webview startup.
- FR-7.2 Primary modules shall be reachable from a persistent header.
- FR-7.3 The UI shall follow the VS Code light/dark theme.
- FR-7.4 Navigation shall expose ARIA landmarks and current-page state.

### 8. Non-functional requirements

| ID | Requirement | Target | Evidence |
|---|---|---|---|
| NFR-1 | Activation time | No heavy work in `activate()` | `extension.ts` only registers commands/providers |
| NFR-2 | Webview responsiveness | Window large traces | `TIMELINE_WINDOW = 30` |
| NFR-3 | Execution safety | No shell, capped output, timeout | `ProcessManager`, `GCCCompiler` |
| NFR-4 | Privacy | Offline default; consent gate | `AIService.ask` |
| NFR-5 | Credential security | SecretStorage only | `AISecretStorage` |
| NFR-6 | Data durability | Merge defaults on read; versioned | `LearningDataStore` |
| NFR-7 | Accessibility | Landmarks, labels, keyboard-native controls | `AppHeader`, buttons |
| NFR-8 | Compatibility | VS Code ≥ 1.85, Node 18 target | `package.json`, `esbuild.js` |
| NFR-9 | Testability | Pure core, injected adapters | interfaces throughout |
| NFR-10 | Bundle size | Single VSIX under a few hundred KB | 297 KB reported |

### 9. Acceptance criteria

| # | Criterion | Status |
|---|---|---|
| AC-1 | Extension activates without errors | Verified locally per report |
| AC-2 | Dashboard and all six header modules open | Unit-tested navigation; manual verification required |
| AC-3 | Seven algorithms produce deterministic traces | Covered by unit tests |
| AC-4 | Complexity counts match documented conventions | Covered by counter tests |
| AC-5 | Compiler/execution flows work with a real toolchain | Partially verified; cross-platform matrix open |
| AC-6 | Challenge acceptance requires all tests | Implemented in `ChallengeEvaluator`; tests exist |
| AC-7 | AI keys never exposed to webview | Design + tests; audit pending |
| AC-8 | Light and dark themes usable | Implemented; visual audit pending |
| AC-9 | Unit suite passes | 557 reported |
| AC-10 | VSIX installs cleanly | Packaged; clean-install test open |
| AC-11 | CI release pipeline proven | Workflows present; run pending |

### 10. Constraints and dependencies

- **Platform:** VS Code desktop ≥ 1.85; Node 18 target for the extension bundle.
- **Toolchain:** GCC for playground/challenges; GDB for debugging.
- **Content:** bundled static TypeScript/C data; no CMS.
- **Network:** optional only for external AI.
- **Regulatory:** none specific; privacy is handled by local-first design.

### 11. Milestones

| Milestone | Content | State |
|---|---|---|
| M1 | Extension shell, dashboard, library | Delivered 0.1.0 |
| M2 | Visualisation engine | Delivered (README Phase 2) |
| M3 | C reference content | Delivered (README Phase 3) |
| M4 | Complexity lab | Delivered 0.2.0 |
| M5 | Playground/debugger | Delivered 0.3.0 |
| M6 | Practice centre | Delivered 0.4.0 |
| M7 | AI assistant | Delivered 0.5.0–0.6.1 |
| M8 | Integration/release readiness | 0.6.2–0.6.4, gate open |
| M9 | Public stable release | Not yet evidenced |

### 12. Assumptions and open questions

**Assumptions:** users can install GCC; bundled content is pedagogically sufficient;
offline AI is acceptable for most questions; a single maintainer can support three OSes.

**Open questions:**

1. Which platforms and toolchain versions are officially supported?
2. Is Marketplace publication approved, and under which publisher identity?
3. Should generated questions ever enter the verified bank after review?
4. What is the policy for telemetry, if any?
5. How will accessibility conformance be evidenced?

### 13. Future scope

Graph/DP/greedy/backtracking visualisations, multi-language execution, auto-scored mock
exams, Web Worker offloading, i18n, classroom packs. See
[45-Future-Features.md](./45-Future-Features.md).

## Code References

| Requirement group | Files |
|---|---|
| FR-1 | `src/core/algorithms/*`, `src/webview/pages/AlgorithmLibrary.tsx`, `AlgorithmDetail.tsx` |
| FR-2 | `src/core/visualization/**`, `src/webview/hooks/useVisualization.ts` |
| FR-3 | `src/core/complexity/**` |
| FR-4 | `src/core/compiler/*`, `src/core/execution/*`, `src/core/debugging/*` |
| FR-5 | `src/core/practice/*`, `questions/*`, `quizzes/*`, `challenges/*`, `practicals/*` |
| FR-6 | `src/core/ai/**`, `src/extension/ai/message-handler.ts`, `AISecretStorage.ts` |
| FR-7 | `src/extension/commands/index.ts`, `src/webview/App.tsx`, `AppHeader.tsx` |

## Related Files

- `docs/PRD.md` (superseded)
- `README.md`
- `CHANGELOG.md`
- `docs/PHASE_8_AUDIT_REPORT.md`

## Dependencies

See [06-Technical-Requirements-Document-TRD.md](./06-Technical-Requirements-Document-TRD.md)
and [26-Environment-Configuration.md](./26-Environment-Configuration.md).

## Recommendations

1. Convert the acceptance criteria into an executable release checklist.
2. Add explicit support matrix and Marketplace limitation statements.
3. Resolve the open questions before a stable launch.
4. Add instrumentation only with clear consent and local storage.

## Future Improvements

- Requirement traceability from tests to FR IDs.
- Automated accessibility and visual regression checks.
- Outcome-based KPIs with privacy-preserving aggregation.

## See also

- [03-Project-Description.md](./03-Project-Description.md)
- [06-Technical-Requirements-Document-TRD.md](./06-Technical-Requirements-Document-TRD.md)
- [39-Testing-Strategy.md](./39-Testing-Strategy.md)
- [45-Future-Features.md](./45-Future-Features.md)
