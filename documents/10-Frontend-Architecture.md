# 10 — Frontend Architecture

## Purpose

Document the React webview in detail: entry point, component hierarchy, hooks, styling
system, rendering strategy, state management, message integration and known frontend
constraints.

## Overview

The frontend is a React 18 single-page application bundled by esbuild as a browser
IIFE into `dist/webview.js`. It is loaded by a VS Code `WebviewPanel` whose HTML sets a
strict CSP and a per-load nonce. There is no router, no CSS framework pipeline and no
global state library. UI is built from four local primitives and a design-token module.

## Detailed sections

### 1. Entry and bootstrap

`src/webview/App.tsx` is the esbuild entry. On mount it:

1. Posts `GET_ALGORITHMS`.
2. Posts `DAA_WEBVIEW_READY` (host handshake).
3. Subscribes to `window` message events.
4. Handles `ALGORITHMS_DATA`, `ALGORITHM_DETAIL`, `OPEN_VIEW`, `AI_EDITOR_REQUEST`.

`src/webview/utils/index.ts` encapsulates `acquireVsCodeApi()` so components never call
it directly.

### 2. Component hierarchy

```mermaid
graph TD
  App --> Layout
  Layout --> AppHeader
  Layout --> Pages
  Pages --> Dashboard
  Pages --> AlgorithmLibrary
  Pages --> AlgorithmDetail
  Pages --> AlgorithmVisualizer
  Pages --> ComplexityAnalyzerPage
  Pages --> PerformanceLabPage
  Pages --> AlgorithmComparisonPage
  Pages --> CodePlaygroundPage
  Pages --> PracticePage
  Pages --> QuizPage
  Pages --> CodingChallengesPage
  Pages --> PracticalPreparationPage
  Pages --> LearningProgressPage
  Pages --> AIAssistant
  Pages --> OnboardingPage

  Dashboard --> StatCard
  Dashboard --> CategoryCard
  AlgorithmLibrary --> SearchBox
  AlgorithmLibrary --> AlgorithmCard
  AlgorithmVisualizer --> PlaybackControls
  AlgorithmVisualizer --> ArrayRenderer
  AlgorithmVisualizer --> ExecutionExplanation
  AlgorithmVisualizer --> VariableInspector
  AlgorithmVisualizer --> StepTimeline
  AlgorithmVisualizer --> ComplexityIndicator
  AlgorithmVisualizer --> InputEditor
  ComplexityAnalyzerPage --> ComplexitySummary
  ComplexityAnalyzerPage --> ComplexityDerivation
  ComplexityAnalyzerPage --> OperationMetrics
  ComplexityAnalyzerPage --> SpaceAnalysisPanel
  ComplexityAnalyzerPage --> LearningModuleView
  PerformanceLabPage --> BenchmarkResults
  PerformanceLabPage --> GrowthChart
  PerformanceLabPage --> MeasuredOperationsChart
  AlgorithmComparisonPage --> ComparisonResultsTable
  CodePlaygroundPage --> CodeEditor
  CodePlaygroundPage --> CompilerStatus
  CodePlaygroundPage --> DiagnosticsPanel
  CodePlaygroundPage --> ConsolePanel
  CodePlaygroundPage --> InputPanel
  CodePlaygroundPage --> ExecutionToolbar
  CodePlaygroundPage --> DebugControls
  CodePlaygroundPage --> CallStackPanel
  CodePlaygroundPage --> VariableInspector
  CodePlaygroundPage --> TestCaseManager
  CodePlaygroundPage --> TestResultsPanel
  CodePlaygroundPage --> ExecutionTracePanel
  PracticePage --> PracticeDashboard
  QuizPage --> QuizWorkspace
  QuizPage --> QuizResult
  CodingChallengesPage --> ChallengeExplorer
  PracticalPreparationPage --> PracticalPreparation
  LearningProgressPage --> LearningDashboard
  AIAssistant --> AIMessage
  AIAssistant --> AIMarkdown
  AIAssistant --> AIProviderSettings
  AIAssistant --> AIPracticeTools
  AIAssistant --> AIQuestionReview
  AIAssistant --> AIVisualizationAssistant
  AIAssistant --> AIContextPublisher
```

Counts: 15 pages, 55 component files, 5 hook files.

### 3. Hooks

| Hook | Responsibility | Key state |
|---|---|---|
| `useVisualization` | Generate trace, expose step index, playback, speed | trace, index, playing, error |
| `usePlayback` | Playback-specific helpers (interval control) | playing, speed |
| `usePractice` | Practice protocol requests and responses | questions, attempts, progress |
| `useAI` | AI protocol, conversations, streaming, drafts | messages, isStreaming, drafts |

`useVisualization` is the clearest example of frontend behaviour: it calls the pure
`visualizationEngine.generateTrace`, clamps navigation, and auto-advances with
`setInterval` at `max(100, 1000 / speed)` ms. Its effect returns `clearInterval`, which
the Phase 8 work verified.

### 4. Styling and design system

There is **no Tailwind CSS build**. Styling uses:

- `COLORS`, `STATUS_COLORS`, `SPACING`, `RADIUS`, `TYPOGRAPHY`, `SHADOWS`,
  `FONT_FAMILY` in `src/webview/components/Theme.ts`.
- Surfaces map to `--vscode-*` CSS variables with dark fallbacks, so the UI follows the
  user's light/dark theme.
- Inline `style` objects and the `Box`/`Flex`/`Text`/`Button` primitives.
- `src/webview/Theme.ts` re-exports the tokens for pages that import from the root.

`tailwindcss` is declared in `package.json` but no config, directive or class pipeline
exists. `lucide-react`, `d3` and `recharts` are likewise declared without imports.
Charts are implemented as inline SVG/CSS in the complexity components.

Design detail: [32-Accessibility.md](./32-Accessibility.md) and
[22-Component-Documentation.md](./22-Component-Documentation.md).

### 5. Rendering strategy

| Area | Strategy |
|---|---|
| Shell | Conditional render per `view`; no code splitting |
| Lists | `.map` with stable ids; no virtualisation except timeline windowing |
| Charts | Inline SVG generated from props |
| Code editor | Custom textarea/highlight overlay (`CodeEditor`, `cSyntax`) |
| Markdown (AI) | Custom renderer `AIMarkdown` (no external markdown package) |
| Animations | CSS transitions; visualizer auto-advance via interval |
| Long traces | `StepTimeline` renders a 30-step window with a range caption |

### 6. State and data flow

```mermaid
sequenceDiagram
  participant Page
  participant Hook
  participant Core as Pure core
  participant Host
  Page->>Hook: user action
  Hook->>Core: pure computation (trace/score)
  Core-->>Hook: result
  Hook-->>Page: state update
  Page->>Host: postToExtension(type, payload)
  Host-->>Page: window message
  Page->>Hook: update from response
```

Rules observed:

- Pages never import Node modules.
- Durable data is always fetched/mutated through the host.
- Pure computations (trace generation, answer evaluation, complexity) run locally.
- The assistant receives context only through explicit user attachment, published by
  `aiContextRegistry`.

### 7. Message integration

Three namespaced protocols plus core messages. Each page owns its request/response
handling via a hook. The host routes by set membership and replies with the same
`type` family (`*_LOADED`, `*_RESULT`, `*_ERROR`).

Examples:

- Playground: `GET_COMPILER_STATUS` → `COMPILER_STATUS`; `RUN_PROGRAM` →
  `EXECUTION_RESULT`; `DEBUG_ACTION` → `DEBUG_STATE_CHANGED`.
- Practice: `START_QUIZ` → `QUIZ_STARTED`; `SUBMIT_CHALLENGE` → `CHALLENGE_RESULT`.
- AI: `ASK_ASSISTANT` → `AI_RESPONSE_STARTED` → `AI_CHUNK` → `AI_RESPONSE` or
  `AI_ERROR`.

Full catalogue: [13-API-Documentation.md](./13-API-Documentation.md).

### 8. Frontend constraints and observations

| Observation | Impact |
|---|---|
| `App.tsx` enumerates views manually | New views require edits in several places |
| `OPEN_VIEW` allow-list omits `onboarding` | Onboarding deep link is dropped |
| Some components hardcode hex colours | Light-theme contrast risk |
| No memoisation on large lists/charts | Potential re-render cost |
| No error boundary | A page render error can blank the webview |
| Custom markdown renderer | Security depends on escaping discipline |
| Compositional `VariableInspector` name reused | Two components share a name in different folders |

### 9. Responsive behaviour

Layouts use flexbox with `wrap` and `minWidth`-style constraints; there are no media
queries or breakpoint tokens. The webview is expected to be used in editor-sized panels.
Narrow widths may cause horizontal scrolling in tables and the code editor. This is
recorded as a Phase 8 open item.

### 10. Accessibility baseline

- `AppHeader` uses `role="navigation"`, `aria-label`, and `aria-current="page"`.
- Buttons are native `<button>` elements.
- The conversation delete button has an explicit `aria-label` (Phase 8).
- No automated axe/accessibility test exists.
- Focus management on view changes is not implemented.

## Code References

| Concern | File |
|---|---|
| Entry/shell | `src/webview/App.tsx` |
| Layout | `src/webview/components/Layout.tsx` |
| Header | `src/webview/components/AppHeader.tsx` |
| Primitives | `src/webview/components/primitives.tsx` |
| Tokens | `src/webview/components/Theme.ts`, `src/webview/Theme.ts` |
| Hooks | `src/webview/hooks/*.ts` |
| Messaging | `src/webview/utils/index.ts` |
| AI context | `src/webview/services/aiContextRegistry.ts` |
| Playback | `src/webview/hooks/useVisualization.ts`, `components/visualization/PlaybackControls.tsx` |
| Timeline windowing | `src/webview/components/visualization/StepTimeline.tsx` |

## Related Files

- `esbuild.js` (webview bundle config)
- `src/shared/constants/index.ts`
- `documents/22-Component-Documentation.md`
- `documents/32-Accessibility.md`
- `documents/30-Performance.md`

## Dependencies

`react`, `react-dom` only. All other UI dependencies declared in `package.json` are not
imported. No CSS loader, PostCSS or Tailwind pipeline is configured in `esbuild.js`.

## Recommendations

1. Add an error boundary around the routed page.
2. Derive the `OPEN_VIEW` allow-list from the `View` union.
3. Replace remaining hardcoded colours with tokens.
4. Add `React.memo`/`useMemo` for large tables and charts.
5. Add an accessibility smoke test (keyboard traversal, landmarks, labels).
6. Remove unused UI dependencies.

## Future Improvements

- Lazy-load heavy pages with dynamic `import()` (requires bundle splitting).
- Introduce a component gallery/Storybook-equivalent for visual review.
- Virtualise long lists if practice content grows.
- Add reduced-motion support for playback animations.

## See also

- [09-Application-Architecture.md](./09-Application-Architecture.md)
- [13-API-Documentation.md](./13-API-Documentation.md)
- [22-Component-Documentation.md](./22-Component-Documentation.md)
- [30-Performance.md](./30-Performance.md)
- [32-Accessibility.md](./32-Accessibility.md)
