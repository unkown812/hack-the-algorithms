# 01 — Project Overview

## Purpose

To provide a complete, evidence-based map of the `hack-the-algorithms`
repository: what the product is, what it contains, how it is structured and how it
is built.

## Overview

The `hack-the-algorithms` repository implements **Hack The Algorithms**, also
published as the **DAA (Design and Analysis of Algorithms) Learning Companion**, an
interactive algorithm learning and visualization extension for Visual Studio Code.

The extension is written in TypeScript and ships two esbuild bundles:

- an extension host bundle (`src/extension/**`) executed by the VS Code extension
  host as CommonJS (`dist/extension.js`, `external: ['vscode']`), and
- a webview React bundle (`src/webview/App.tsx`) executed in the VS Code webview
  runtime as an IIFE (`dist/webview.js`).

All algorithm content, references and tests ship inside the extension; no backend
service, database or cloud account is required at runtime.

## Detailed Sections

### 1.1 Product identity

| Attribute | Value |
|---|---|
| Repository | `github.com/ukown812/hack-the-algorithms` |
| Extension id | `hack-the-algorithm` |
| Display name | Hack The Algorithms |
| Version | `0.6.4` |
| Publisher | `ukown812` |
| License | MIT |
| VS Code engine | `^1.85.0` |
| Categories | Education, Visualization, Programming Languages |
| Subject | Design and Analysis of Algorithms (DAA) |
| Languages shipped | C (implementation, reference material) |

### 1.2 Repository contents (source inventory)

| Area | Folder | Notes |
|---|---|---|
| Extension host | `src/extension/` | Entry point, command registration, panels, message routing, services |
| Core engine | `src/core/` | Algorithms, visualization, complexity, execution, compiler, debugging, AI, practice content |
| Shared contracts | `src/shared/` | Constants, types and utilities reused by host and webview |
| Webview UI | `src/webview/` | React pages, components, hooks, services, types, utils, design tokens |
| Tests | `tests/unit/`, `test/` | Vitest unit suite and VS Code extension test harness |
| Build output | `dist/` | esbuild artifacts (generated) |
| Documentation | `docs/` | Phase-level design documents and source-repo docs |

Source size metrics (TypeScript + TSX lines, excluding generated `dist/`,
`node_modules/` and `.git/`):

- `src/core/` — approximately **24.7k LOC**
- `src/webview/` — approximately **14.7k LOC**
- `src/extension/` — approximately **2.1k LOC**
- `src/shared/` — approximately **341 LOC**
- Repository-wide `src/` total — approximately **41.9k LOC**

The extension currently contains **252 source files** (178 TypeScript, 67
TSX) under `src/`.

### 1.3 Feature phases

The product is developed in incremental phases, each shipped and documented in
the repository changelog:

1. **Phase 1** — Dashboard, algorithm library, algorithm detail pages, Activity
   Bar explorer.
2. **Phase 2** — Reusable deterministic visualization engine, step playback,
   sorting/searching visualizations, array renderer, input playground, variable
   inspector, pseudocode synchronization, complexity indicators, execution
   explanations.
3. **Phase 3** — University-style C DAA practicals (binary search, insertion
   sort, Kruskal, fractional knapsack, min/max, Floyd-Warshall, Bellman-Ford,
   8-queens, 15-puzzle, Rabin-Karp).
4. **Phase 4** — Complexity analyzer, instrumented operation counting, space
   analysis, performance lab, algorithm comparison, explanation engine, reports
   (Markdown/CSV/JSON), learning content.
5. **Phase 5** — C code playground: GCC toolchain detection, compilation with
   diagnostics, local execution engine, console, stdin panel, GDB debugging, source
   derived tracing, test cases, reference implementation comparison, starter
   templates, saved programs and history.
6. **Phase 6** — Practice centre: curated question bank, quizzes, code output
   prediction, find-the-error, complexity challenges, coding challenges with
   automated hidden test evaluation, practicals, mock exams, viva, progress
   dashboard, revision recommendations, bookmarks, local progress store.
7. **Phase 7** — AI Learning Assistant (offline local knowledge base, OpenAI,
   Gemini; seven explanation modes; algorithm tutor; code explainer; debugging
   assistant; complexity tutor; visualization assistant; practical/viva assistant;
   question generator; learning advisor; privacy consent model; secret storage).
7.1 — Streaming answers, semantic retrieval, local model provider (Ollama
   compatible), automatic context binding, generated-question review workflow.
7.2 — Completion pass of the assistant (practice tools, learning plan, follow-up
   tasks, context truncation reporting, settings exposure).
8 — Release readiness remediation (deep links, library navigation, shared theme,
   security hardening, dead-control fixes), onboarding (seven-module learning path),
   unified navigation (`AppHeader`), accessibility/performance fixes, CI/CD
   workflows, final release close documentation.

### 1.4 Entry points and commands

Activation events and contributed commands (`src/extension/commands/index.ts`,
`package.json` `contributes`):

| Command ID | Title |
|---|---|
| `hack-the-algorithm.openDashboard` | Hack the Algorithm: Open Dashboard |
| `hack-the-algorithm.openAlgorithmLibrary` | Hack the Algorithm: Algorithm Library |
| `hack-the-algorithm.openPractice` | Hack the Algorithm: Practice Centre |
| `hack-the-algorithm.openAIAssistant` | Hack the Algorithm: AI Learning Assistant |
| `hack-the-algorithm.openOnboarding` | Hack the Algorithm: Onboarding |
| `hack-the-algorithm.ai.explainSelection` | Algoswine: Explain Selected Code |
| `hack-the-algorithm.ai.explainFunction` | Algoswine: Explain This Function |
| `hack-the-algorithm.ai.generatePseudocode` | Algoswine: Generate Pseudocode |
| `hack-the-algorithm.ai.findBugs` | Algoswine: Find Potential Bugs |
| `hack-the-algorithm.ai.suggestImprovements` | Algoswine: Suggest Improvements |
| `hack-the-algorithm.ai.explainComplexity` | Algoswine: Explain Complexity |
| `hack-the-algorithm.ai.generateDocumentation` | Algoswine: Generate Documentation |

Views: activity bar container `hack-the-algorithm`, view `hack-the-algorithm.explorer`
(**Algorithm Explorer**).

### 1.5 Build and quality commands

From `package.json` scripts and CI workflows:

- `npm run compile` → `node esbuild.js`
- `npm run watch` → `node esbuild.js --watch`
- `npm run check-types` → `tsc --noEmit`
- `npm run lint` → `eslint src --ext .ts,.tsx`
- `npm run test` → `vitest run`
- `npm run package` → `vsce package`

CI (`.github/workflows/ci.yml`): checkout → Node 22 → `npm ci` → type check →
lint → compile → unit tests.

## Code References

- `package.json` — extension manifest, contributes, engine, scripts, dependencies.
- `src/extension/extension.ts` — extension entry point and activation.
- `src/extension/commands/index.ts` — command registration and webview routing.
- `src/webview/App.tsx` — webview view state machine and page composition.
- `src/shared/constants/index.ts` — command ids, message protocols, categories.

## Related Files

- `./02-Executive-Summary.md`, `./03-Project-Description.md`,
  `./07-Software-Architecture.md`, `./08-System-Architecture.md`,
  `./24-Codebase-Structure.md`, `./25-Folder-Structure.md`.

## Dependencies

- TypeScript 5.7, React 18.3, esbuild, VS Code Extension API `^1.85.0`.

## Recommendations

- Keep phase documentation and this suite aligned during future releases.

## Future Improvements

- Add more algorithms (graph, DP, greedy) to the registry as visualizations mature.

---

**Evidence used:** `package.json`, `src/extension/extension.ts`,
`src/extension/commands/index.ts`, `src/webview/App.tsx`,
`src/shared/constants/index.ts`, `src/core/algorithms/registry.ts`,
`CHANGELOG.md`, `.github/workflows/*.yml`.
