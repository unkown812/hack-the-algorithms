# 03 — Project Description

## Purpose

Describe the problem domain, target users, pedagogical model and implemented feature
narrative of the DAA Learning Companion, in enough detail that a product or engineering
newcomer can explain the product without reading source code.

## Overview

Design and Analysis of Algorithms is traditionally taught through static notes,
pseudocode and hand-drawn traces. Students struggle to connect three representations:
the *algorithm idea*, the *execution behaviour* and the *C implementation*. Existing
tools specialise: visualisers show bars but not real compilation; online judges run
code but do not explain complexity; AI chat answers questions but can hallucinate and
requires connectivity.

This project integrates those representations inside the editor students already use.
Its central design commitment is **evidence over assertion**: traces are generated
deterministically, operation counts are instrumented, compiler diagnostics come from a
real GCC run, and AI answers are grounded in a bundled verified corpus with a validator
that flags fabricated execution claims.

## Detailed sections

### 1. Problem statement

Students preparing for a DAA course or practical examination need to:

1. Learn the theory, assumptions and derivations behind complexity classes.
2. See an algorithm execute step by step on concrete data.
3. Read and write correct C implementations.
4. Compile, run, debug and test code locally.
5. Measure behaviour and compare algorithms fairly.
6. Practise exam-style questions and coding problems.
7. Receive explanations adapted to their level without leaving the editor.

Most toolchains cover one or two of these and lose context when switching. The
extension keeps all seven in one panel with a shared algorithm registry, so the same
algorithm id links theory, visualisation, code, analysis and practice.

### 2. Target users

| User | Primary needs | Product surface |
|---|---|---|
| Undergraduate DAA student | Understand algorithms, finish practicals | Library, visualizer, practicals, viva |
| Exam candidate | Timed practice, weak-topic revision | Quizzes, challenges, progress, recommendations |
| Self-taught developer | Connect Big-O to real measurements | Complexity analyzer, performance lab |
| Teaching assistant / lecturer | Demonstrate execution and debugging | Visualizer, playground, GDB |
| Beginner C programmer | Compile/run/debug without terminal setup | Playground, diagnostics, templates |
| Privacy-sensitive learner | Explanations without cloud | Local knowledge provider, local LLM |

There is no administrator, organisation or multi-tenant role. All data is per-user and
local (see [15-Authorization.md](./15-Authorization.md)).

### 3. Pedagogical model

The onboarding page and README define a six-step loop:

1. **Learn** — theory, problem statement, approach, use cases.
2. **Understand** — reviewed C implementation and line-level explanations.
3. **Visualize** — deterministic `ExecutionStep[]` with playback.
4. **Implement** — edit, compile, run, test and debug C.
5. **Analyze** — theoretical derivation plus instrumented counts and benchmarks.
6. **Practice** — questions, challenges, practicals, viva, mock exams.

Two cross-cutting mechanisms reinforce the loop:

- **Progress derivation** — statistics, topic performance and recommendations are
  recomputed from recorded events (`src/core/practice/PracticeService.ts` `write()`),
  never entered manually.
- **Explainability** — recommendations and AI answers carry reasons/sources; AI answers
  are validated before display.

### 4. Implemented feature narrative

#### 4.1 Algorithm learning (Phases 1–3)

Seven algorithms are registered: binary search, linear search, bubble sort, selection
sort, insertion sort, merge sort and quick sort. Each entry carries description,
theory, problem statement, approach, pseudocode, language support, time/space
complexity, optional `detailedComplexity` with derivations, use cases, related
algorithms and tags (`src/core/algorithms/types.ts`). C sources live in
`src/core/code-data/*.c` with matching TypeScript modules that expose code and
explanation data.

#### 4.2 Visualisation (Phase 2)

A `VisualizationEngine` holds a map of per-algorithm `TraceGenerator`s. Generators
produce a deterministic `AlgorithmTrace` containing `ExecutionStep`s with array state,
variable snapshots, highlights, explanations and running counters. The engine never
executes user code. Playback is implemented by `useVisualization` (interval-driven
auto-advance, speed 0.25×–4×) with play/pause/next/previous/restart/jump.

#### 4.3 Complexity and performance (Phase 4)

Four data classes are kept strictly separate: **THEORETICAL**, **INSTRUMENTED**,
**ESTIMATED** and **MEASURED** (README; `docs/ARCHITECTURE.md`). The instrumented engine
mirrors the C implementations statement for statement, with per-algorithm counting
conventions in `CountingConventions.ts`. Benchmarks use warm-up runs, repeated trials,
output validation, cancellation and per-algorithm input limits. Reports export as
Markdown, CSV and JSON through a native save dialog.

#### 4.4 C playground and debugging (Phase 5)

The host detects GCC across platform-specific candidate paths, reads its version and
performs a compile-and-run smoke test. Compilation supports C99/C11/C17, `-O0/-O1/-O2`,
warning level and debug symbols. Diagnostics are parsed into categories, plain-language
explanations, source lines and suggestions. Execution uses `spawn` with `shell: false`,
a unique temp directory, a sanitised environment, output caps and process-tree
termination. GDB is driven through the machine interface for breakpoints, stepping,
variables and call stack.

#### 4.5 Practice and assessment (Phase 6)

- 79 verified questions in ten categories, eight question types.
- Learning, test and revision quiz modes; four presets plus custom quizzes.
- 23 coding challenges with public, practice and hidden tests; acceptance requires all
  tests to pass.
- 10 practicals in university-paper structure, 27 viva questions, 4 mock exams.
- Bookmarks, revision lists, achievements (10 rules) and a progress dashboard.
- Local, versioned, migratable and exportable progress data.

#### 4.6 AI assistant (Phase 7 / 7.1 / 7.2)

Four providers behind one interface: offline `local`, `local-llm` (Ollama-compatible),
OpenAI and Gemini. Seven explanation modes. Feature modules include algorithm tutor,
code explainer (seven editor commands), debugging assistant, complexity tutor,
visualisation assistant, practical/viva assistant, question generator with a review
workflow, and a learning advisor. Retrieval uses keyword scoring plus a local hashed
embedding index. Answers can stream and be cancelled. Credentials live in SecretStorage;
user-selected context leaves the machine only with explicit consent.

#### 4.7 Integration and onboarding (Phase 8)

Version 0.6.2–0.6.4 added a webview readiness handshake and queued deep links, correct
library navigation, VS Code theme tokens, a random CSP nonce per load, a unified
`AppHeader`, accessible navigation landmarks, a windowed step timeline (30 steps), an
onboarding page with seven module steps, and CI workflows for test and release.

### 5. What the product is not

- Not a hosted LMS; there is no server, database or account system.
- Not a general-purpose IDE; editing is limited to the built-in C playground editor.
- Not a sandbox; timeouts do not isolate untrusted programs (documented in
  `docs/SECURITY.md`).
- Not a multi-language judge; challenges and execution target C only.

### 6. User-visible limitations

| Limitation | Where documented |
|---|---|
| Timeout is not a sandbox | `docs/SECURITY.md`, README |
| Offline AI quality bounded by bundled corpus | `docs/PHASE8_REPORT.md` §3 |
| Mock exams are conversational, not auto-scored | `docs/PHASE8_REPORT.md` §3 |
| Visualisation playback commands use a fixed vocabulary | `docs/PHASE8_REPORT.md` §3 |
| Only 7 algorithms are visualisable | `src/core/algorithms/registry.ts` |
| Only C is supported for execution | `src/core/playground/types.ts` |

## Code References

| Feature | Primary files |
|---|---|
| Algorithm model | `src/core/algorithms/types.ts`, `registry.ts` |
| Visualisation | `src/core/visualization/engine/*`, `generators/*` |
| Complexity | `src/core/complexity/**` |
| Compiler/execution | `src/core/compiler/*`, `src/core/execution/*` |
| Debugging | `src/core/debugging/*`, `src/core/tracing/*` |
| Practice | `src/core/practice/*`, `questions/*`, `quizzes/*`, `challenges/*`, `practicals/*` |
| AI | `src/core/ai/**`, `src/extension/ai/message-handler.ts` |
| UI | `src/webview/pages/*`, `src/webview/components/*` |

## Related Files

- `README.md` — canonical feature list and ten C practicals
- `docs/USER_GUIDE.md` — task-oriented usage
- `docs/PRD.md`, `docs/TRD.md` — original requirement documents
- `CHANGELOG.md` — release-by-release changes

## Dependencies

VS Code API, Node.js runtime, GCC (playground), GDB (debugger), React (UI), optional
AI providers. See [26-Environment-Configuration.md](./26-Environment-Configuration.md).

## Recommendations

1. Align the algorithm library with the practice catalogue so "learn" and "practise"
   cover the same topics.
2. Make toolchain absence a first-class onboarding state with install guidance.
3. Surface the data-classification legend wherever numbers are shown, not only in docs.
4. Add an explicit "what runs locally vs remotely" panel for first-time AI use.

## Future Improvements

- Graph, DP, greedy, backtracking and string-matching visualisations.
- Multi-language playground (C++, Python, Java) as listed in `docs/ROADMAP.md`.
- Auto-scored mock exams.
- Classroom/export bundles for instructors.

## See also

- [05-Product-Requirements-Document-PRD.md](./05-Product-Requirements-Document-PRD.md)
- [16-User-Flows.md](./16-User-Flows.md)
- [17-Business-Flows.md](./17-Business-Flows.md)
- [45-Future-Features.md](./45-Future-Features.md)
