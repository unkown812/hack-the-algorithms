# 22 — Component Documentation

## Purpose

Catalogue the React components in `src/webview`, describing each component's role,
inputs, notable behaviour and dependencies. Components are grouped by feature area.

## Overview

There are 15 page components and 55 component files. Pages own data fetching through
hooks or the message protocol; presentational components are mostly stateless and
receive props. All visual styling uses the local primitives and the design tokens in
`components/Theme.ts`.

## Detailed sections

### 1. Shell and primitives

| Component | File | Role | Notable props/behaviour |
|---|---|---|---|
| `App` | `App.tsx` | Root shell, routing, global state | `view`, `algorithms`, `selectedAlgorithm` |
| `Layout` | `components/Layout.tsx` | Page background and min-height | children |
| `AppHeader` | `components/AppHeader.tsx` | Primary navigation | `items`, `current`, `onNavigate`; `role="navigation"`, `aria-current` |
| `Box` | `components/primitives.tsx` | Div wrapper | style, onClick, role |
| `Flex` | `components/primitives.tsx` | Flex container | direction, align, justify, gap, wrap |
| `Text` | `components/primitives.tsx` | Typographic element | `as` h1–h4/span/p/div |
| `Button` | `components/primitives.tsx` | Button | variant primary/secondary/ghost/danger; size sm/md/lg |

### 2. Shared components

| Component | File | Role |
|---|---|---|
| `AlgorithmCard` | `components/AlgorithmCard.tsx` | Algorithm summary card with select action |
| `CategoryCard` | `components/CategoryCard.tsx` | Category tile with count/navigation |
| `SearchBox` | `components/SearchBox.tsx` | Controlled search input |
| `StatCard` | `components/StatCard.tsx` | Metric tile |

### 3. Visualisation (`components/visualization/`)

| Component | Role |
|---|---|
| `ArrayRenderer` | SVG bars with state colours (comparing, swapping, sorted, found, eliminated) |
| `InputEditor` | Manual/random/preset input configuration and validation |
| `PlaybackControls` | Play, pause, next, previous, restart, first/last, speed |
| `StepTimeline` | Step list; renders a 30-step window for large traces with range caption |
| `ExecutionExplanation` | Human-readable description of the current step |
| `VariableInspector` | Live variable table |
| `ComplexityIndicator` | Observed counters vs theoretical class |

The folder exports through `index.ts`.

### 4. Complexity (`components/complexity/`)

| Component | Role |
|---|---|
| `ComplexitySummary` | Best/average/worst/space classes with labels |
| `ComplexityDerivation` | Explanations, assumptions and code sections |
| `OperationMetrics` | Instrumented counter table; unsupported counters shown as n/a |
| `SpaceAnalysisPanel` | Theoretical, estimated and measured space kept separate |
| `ComplexityChart` | Comparative class visualisation |
| `ComplexityGrowthChart` | Growth across input sizes |
| `GrowthChart` | Generic growth chart |
| `MeasuredOperationsChart` | Measured operation counts, optional log scale |
| `BenchmarkResults` | Trial timings, validation status, duration |
| `ComparisonResultsTable` | Multi-algorithm comparison with family warnings |
| `ComplexityReportPreview` | Rendered Markdown/CSV/JSON preview before export |
| `LearningModuleView` | Time/space learning topics and notation reference |

### 5. Playground (`components/playground/`)

| Component | Role |
|---|---|
| `CodeEditor` | C editor: line numbers, breakpoint gutter, highlight, current line |
| `cSyntax` | Lightweight C syntax tokeniser/highlighter |
| `CompilerStatus` | Toolchain availability, version, refresh |
| `DiagnosticsPanel` | Categorised diagnostics with explanation and source line |
| `ConsolePanel` | stdout/stderr, exit code, duration, command line |
| `InputPanel` | stdin editor with reusable presets |
| `ExecutionToolbar` | Compile/run/stop/test actions and configuration |
| `TestCaseManager` | CRUD for test cases and comparison mode |
| `TestResultsPanel` | Per-case pass/fail and expected/actual |
| `ExecutionTracePanel` | Source-line trace with variables and live array |

### 6. Debugging (`components/debugging/`)

| Component | Role |
|---|---|
| `DebugControls` | Continue, step over/into/out, stop, breakpoint actions |
| `VariableInspector` | Frame variables with expandable arrays |
| `CallStackPanel` | Frame list and selection |

Note: `VariableInspector` exists both in `visualization/` and `debugging/` with
different responsibilities; imports must use the correct path.

### 7. Execution bridge (`components/execution/`)

| Component | Role |
|---|---|
| `ExecutionTracePanel` | Displays GDB-derived execution trace and live array |

### 8. Testing (`components/testing/`)

| Component | Role |
|---|---|
| `TestCaseManager` | Test case authoring |
| `TestResultsPanel` | Test outcomes |

### 9. Practice, quizzes, challenges, practicals, progress

| Component | Folder | Role |
|---|---|---|
| `PracticeDashboard` | `practice/` | Practice hub: modes, categories, resume state |
| `QuizWorkspace` | `quizzes/` | Question navigator, timer, answer controls |
| `QuizResult` | `quizzes/` | Score, accuracy, topic breakdown, revision list |
| `ChallengeExplorer` | `challenges/` | Challenge list/detail with editor and submission |
| `PracticalPreparation` | `practicals/` | Practical paper, modes, viva, mock exam |
| `LearningDashboard` | `progress/` | Statistics, activity, weak topics, achievements |

### 10. AI (`components/ai/`)

| Component | Role |
|---|---|
| `AIMessage` | Message bubble with role, sources, actions |
| `AIMarkdown` | Custom markdown renderer with code blocks and links |
| `AIProviderSettings` | Provider, key, model, budgets, test connection |
| `AIPracticeTools` | Question generator, viva generation, mock exam, learning plan |
| `AIQuestionReview` | Approve/reject generated drafts with notes |
| `AIVisualizationAssistant` | Inline assistant for the current trace step |
| `AIContextPublisher` | Publishes page context to the context registry |

### 11. Pages

| Page | File | Key dependencies |
|---|---|---|
| `Dashboard` | `pages/Dashboard.tsx` | registry, stats, quick actions |
| `AlgorithmLibrary` | `pages/AlgorithmLibrary.tsx` | `searchAlgorithms`, `AlgorithmCard` |
| `AlgorithmDetail` | `pages/AlgorithmDetail.tsx` | `Algorithm`, code data |
| `AlgorithmVisualizer` | `pages/AlgorithmVisualizer.tsx` | `useVisualization`, visualisation components |
| `ComplexityAnalyzerPage` | `pages/ComplexityAnalyzerPage.tsx` | complexity core |
| `PerformanceLabPage` | `pages/PerformanceLabPage.tsx` | benchmark runner |
| `AlgorithmComparisonPage` | `pages/AlgorithmComparisonPage.tsx` | comparison service |
| `CodePlaygroundPage` | `pages/CodePlaygroundPage.tsx` | playground protocol, 954 LOC |
| `PracticePage` | `pages/PracticePage.tsx` | practice protocol |
| `QuizPage` | `pages/QuizPage.tsx` | quiz protocol |
| `CodingChallengesPage` | `pages/CodingChallengesPage.tsx` | challenge protocol |
| `PracticalPreparationPage` | `pages/PracticalPreparationPage.tsx` | practical protocol |
| `LearningProgressPage` | `pages/LearningProgressPage.tsx` | progress protocol |
| `AIAssistant` | `pages/AIAssistant.tsx` | AI protocol, 745 LOC |
| `OnboardingPage` | `pages/OnboardingPage.tsx` | navigation callbacks |

### 12. Component conventions

- Function components typed with `FunctionComponent`.
- Callbacks prefixed `on*`; internal handlers `handle*`.
- Inline styles typed `React.CSSProperties`.
- No default exports; named exports throughout.
- Page props use explicit `onBack`/`onOpen*` callbacks rather than a router.

### 13. Accessibility notes per component

| Component | State |
|---|---|
| `AppHeader` | Landmark + `aria-current` |
| `Button` | Native button; disabled styling |
| `CodeEditor` | Textarea-based; keyboard editing; gutter breakpoints need pointer |
| `ArrayRenderer` | SVG visualisation has no text alternative |
| `StepTimeline` | Windowed list; selection semantics unclear |
| AI delete button | Explicit `aria-label` |

### 14. Component-level risks

1. `CodePlaygroundPage` and `AIAssistant` are large and multi-responsibility.
2. Charts lack accessible descriptions.
3. No error boundary around pages.
4. Reused component names (`VariableInspector`) increase import mistakes.
5. Some hardcoded colours remain outside the token module.

## Code References

- `src/webview/components/**`
- `src/webview/pages/**`
- `src/webview/components/visualization/index.ts`
- `src/webview/hooks/**`

## Related Files

- `documents/10-Frontend-Architecture.md`
- `documents/32-Accessibility.md`
- `documents/24-Codebase-Structure.md`
- `documents/42-Technical-Debt.md`

## Dependencies

React 18; local primitives; domain types from `src/core`; no component library, chart
library or icon package is imported.

## Recommendations

1. Split the two largest pages into container + feature components.
2. Add text alternatives and summaries to charts.
3. Rename `VariableInspector` variants (`VisualizationVariableInspector`,
   `DebuggerVariableInspector`).
4. Add a component index per folder for stable imports.
5. Add visual regression coverage.

## Future Improvements

- A component playground for isolated development.
- Virtualised lists for large question/challenge catalogues.
- Reduced-motion variants for animated controls.

## See also

- [10-Frontend-Architecture.md](./10-Frontend-Architecture.md)
- [23-Module-Documentation.md](./23-Module-Documentation.md)
- [32-Accessibility.md](./32-Accessibility.md)
