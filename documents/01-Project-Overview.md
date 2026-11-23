# 01 — Project Overview

## Purpose

Give a new team member a single accurate mental model of the repository: what it
builds, who it serves, which technologies it uses, and how the major pieces fit
together. This document is the entry point; deeper detail is linked throughout.

## Overview

**DAA Learning Companion** is a Visual Studio Code extension that teaches *Design and
Analysis of Algorithms* (DAA). It is not a web application and not a hosted service:
everything runs on the developer's machine inside the VS Code extension host and a
sandboxed webview. The repository name is `hack-the-algorithms`; the Marketplace
display name is "Hack The Algorithms"; the UI and internal command prefix use
`DAA Companion` / `daa-companion`.

The product follows a six-stage learning loop that is visible in the navigation and
in the onboarding page:

```mermaid
flowchart LR
  L[Learn<br/>Library & theory] --> U[Understand<br/>C code + explanations]
  U --> V[Visualize<br/>deterministic traces]
  V --> I[Implement<br/>C playground]
  I --> A[Analyze<br/>complexity + benchmarks]
  A --> P[Practice<br/>quizzes, challenges, viva]
  P --> L
```

### Quick facts

| Attribute | Value |
|---|---|
| Extension ID | `ukown812.hack-the-algorithms` |
| Version | `0.6.4` |
| Engine | VS Code `^1.85.0` |
| Activation | 5 `onCommand` events + 1 `onView` event |
| Main entry | `dist/extension.js` (bundled from `src/extension/extension.ts`) |
| Webview entry | `dist/webview.js` (bundled from `src/webview/App.tsx`) |
| Language | TypeScript, React 18, embedded C |
| Build | esbuild (dual target: Node CJS + browser IIFE) |
| Tests | Vitest (38 files) + a VS Code test scaffold |
| Persistence | VS Code global/workspace state, SecretStorage, workspace `.c` files |
| External services | None required; optional OpenAI, Gemini, or a local Ollama-compatible server |
| External toolchain | GCC and optionally GDB, detected locally |

## Detailed sections

### 1. Product surface

The extension contributes one Activity Bar container (`daa-companion`) with an
"Algorithm Explorer" tree view, 12 commands, an editor context menu with seven AI
actions, and nine configuration properties for the AI assistant (`package.json`).

The webview is a single-page application with 15 route states defined in
`src/webview/App.tsx`:

| View state | Page component | Purpose |
|---|---|---|
| `dashboard` | `pages/Dashboard.tsx` | Entry point, statistics, quick actions |
| `library` | `pages/AlgorithmLibrary.tsx` | Searchable/filterable algorithm catalogue |
| `detail` | `pages/AlgorithmDetail.tsx` | Theory, pseudocode, complexity, C code |
| `visualizer` | `pages/AlgorithmVisualizer.tsx` | Step-through execution with playback |
| `analyzer` | `pages/ComplexityAnalyzerPage.tsx` | Theoretical and instrumented complexity |
| `performance` | `pages/PerformanceLabPage.tsx` | Benchmarks and growth charts |
| `comparison` | `pages/AlgorithmComparisonPage.tsx` | Multi-algorithm comparison |
| `playground` | `pages/CodePlaygroundPage.tsx` | C editor, compiler, console, debugger |
| `practice` | `pages/PracticePage.tsx` | Practice centre hub |
| `quiz` | `pages/QuizPage.tsx` | Timed/learning/test quiz runner |
| `challenges` | `pages/CodingChallengesPage.tsx` | 23 coding challenges |
| `practicals` | `pages/PracticalPreparationPage.tsx` | 10 university-style practicals, 4 mock exams |
| `progress` | `pages/LearningProgressPage.tsx` | Statistics, achievements, recommendations |
| `ai-assistant` | `pages/AIAssistant.tsx` | Conversational tutor and tools |
| `onboarding` | `pages/OnboardingPage.tsx` | Seven-module guided tour |

Navigation is handled by `AppHeader` for the six primary modules; deeper pages keep
their own back links.

### 2. Algorithm coverage

`src/core/algorithms/registry.ts` registers exactly seven algorithms:

| Category | Algorithms | Visualization generator |
|---|---|---|
| Searching | Binary Search, Linear Search | yes |
| Sorting | Bubble, Selection, Insertion, Merge, Quick Sort | yes |

Eight categories are declared in `ALGORITHM_CATEGORIES`
(`src/shared/constants/index.ts`) — searching, sorting, greedy, divide-and-conquer,
dynamic-programming, backtracking, graph-algorithms, string-matching — but only the
first two currently contain algorithms. The empty categories are rendered on the
dashboard and lead to an empty library filter.

The *practice* content is much broader than the interactive library: 79 questions in
ten categories, 23 coding challenges, 10 practicals (Kruskal, knapsack, Floyd–Warshall,
Bellman–Ford, 8-Queens, 15-Puzzle, Rabin–Karp, etc.), 27 viva questions and four mock
exams. See [23-Module-Documentation.md](./23-Module-Documentation.md).

### 3. Architectural shape

```mermaid
flowchart TB
  subgraph VS Code
    CMD[Commands / Menus] --> HOST[Extension host<br/>src/extension]
    VIEW[Activity Bar TreeView] --> HOST
    HOST --> CORE[Domain core<br/>src/core]
    HOST --> STATE[(VS Code state<br/>+ SecretStorage)]
    HOST <-->|postMessage| WV[Webview<br/>src/webview React]
    WV --> CORE
  end
  CORE --> GCC[GCC]
  CORE --> GDB[GDB/MI]
  HOST -->|optional HTTPS| AI[OpenAI / Gemini / local LLM]
  HOST --> FS[Workspace files<br/>.daa-playground/programs/*.c]
```

- `src/core` (24.7k LOC) is platform-agnostic domain logic. It has sub-libraries for
  algorithms, visualisation, complexity, compiler/execution/debugging, practice,
  questions, quizzes, challenges, practicals, progress, storage and AI.
- `src/extension` (2.1k LOC) is the privileged adapter: command registration, webview
  lifecycle, message routing, VS Code persistence and SecretStorage.
- `src/webview` (14.7k LOC) is the React UI. It imports `src/core` directly for pure
  computation (visualisation, complexity, question evaluation) and asks the host for
  anything that needs Node or VS Code APIs.
- `src/shared` (341 LOC) holds cross-cutting constants, message names and types.

A key consequence: **the webview bundle includes domain code**. Pure algorithms and
complexity engines therefore run in the renderer, while process, file and secret
operations stay in the host. This split is deliberate and documented in
[07-Software-Architecture.md](./07-Software-Architecture.md).

### 4. Delivery history

The `CHANGELOG.md` records eight phases shipped between 2026-10-01 and 2026-11-22:

| Version | Phase | Headline |
|---|---|---|
| 0.1.0 | 1 | Extension skeleton, dashboard, library |
| 0.2.0 | 4 | Complexity analyzer, instrumented counters, performance lab |
| 0.3.0 | 5 | GCC playground, diagnostics, execution, GDB debugger |
| 0.4.0 | 6 | Practice centre, question bank, challenges, progress |
| 0.5.0 | 7 | AI assistant, providers, tutor features |
| 0.6.0 | 7.1 | Streaming, embeddings, local LLM, question review |
| 0.6.1 | 7.2 | Assistant completion pass, Activity Bar entry |
| 0.6.2–0.6.4 | 8 | Deep links, theme, CSP, onboarding, navigation, CI |

Phase 2 and 3 shipped without dedicated version bumps; their features appear in the
README and source tree (`visualization/`, `code-data/`). See
[50-Changelog-Summary.md](./50-Changelog-Summary.md).

### 5. Current delivery state

Per `docs/PHASE8_REPORT.md`, type-check, lint, compile and the Vitest suite pass, and
a VSIX (`0.6.4`, 33 files, ~297 KB) has been produced. The release gate remains open
for integration/E2E tests, real cross-platform toolchain verification, dependency
audit, clean-install testing and full documentation reconciliation. The repository
still contains the historical `docs/PHASE_8_AUDIT_REPORT.md`, which tracks those items.

## Code References

| Concern | File |
|---|---|
| Extension activation | `src/extension/extension.ts` |
| Commands and webview lifecycle | `src/extension/commands/index.ts` |
| Webview routes | `src/webview/App.tsx` |
| Activity Bar tree | `src/extension/providers/index.ts` |
| Algorithm registry | `src/core/algorithms/registry.ts` |
| Categories | `src/shared/constants/index.ts` |
| Manifest | `package.json` |
| Release artefacts | `docs/PHASE8_REPORT.md`, `CHANGELOG.md` |

## Related Files

- `README.md` — product-facing feature list and C practicals
- `docs/ARCHITECTURE.md` — the original architecture note
- `docs/ROADMAP.md` — phase checklist (partially stale; see Known Issues)
- `src/core/code-data/*.c` — reviewed C implementations
- `resources/algorithms/searching/binary-search.md` — bundleable resource

## Dependencies

Runtime: `react`, `react-dom` (UI); `d3`, `recharts`, `lucide-react`, `tailwindcss`
(declared but not imported in `src/` — see [42-Technical-Debt.md](./42-Technical-Debt.md)).
Host: Node.js built-ins `child_process`, `fs`, `os`, `path`, `crypto`. External
binaries: GCC, GDB. Optional network: OpenAI/Gemini endpoints, local LLM server.

## Recommendations

1. Reconcile `docs/ROADMAP.md` phase labels with the `CHANGELOG.md`/audit numbering;
   the file currently calls Phase 8 "Practice & Assessment Extensions".
2. Either implement or remove the six declared-but-empty algorithm categories to avoid
   dead navigation paths.
3. Remove unused runtime dependencies or adopt them deliberately; this reduces VSIX
   size and supply-chain surface.
4. Treat the seven interactive algorithms as the supported surface and make the broader
   practice catalogue explicit in the UI.

## Future Improvements

- Add algorithm families (greedy, DP, graphs, backtracking, string matching) so the
  library matches the practice catalogue.
- Introduce Web Workers for large traces/benchmarks (see
  [30-Performance.md](./30-Performance.md)).
- Add multi-language support beyond C (explicitly listed as future work in
  `docs/ROADMAP.md`).

## See also

- [02-Executive-Summary.md](./02-Executive-Summary.md)
- [07-Software-Architecture.md](./07-Software-Architecture.md)
- [24-Codebase-Structure.md](./24-Codebase-Structure.md)
- [45-Future-Features.md](./45-Future-Features.md)
