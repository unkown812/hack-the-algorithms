# 22 — Component Documentation

## Purpose

To document the key frontend and backend components of the repository.

## Overview

Component documentation covers the React components of the webview and the
host-side command/service modules.

## Detailed Sections

### 22.1 Webview components

| Component | File | Responsibility |
|---|---|---|
| App | `src/webview/App.tsx` | Root component, view state machine, message routing |
| Layout | `src/webview/components/Layout.tsx` | App shell |
| AppHeader | `src/webview/components/AppHeader.tsx` | Unified navigation (Phase 8) |
| Theme / tokens | `src/webview/components/Theme.ts` | Design tokens, colors, spacing, typography |
| Primitives | `src/webview/components/primitives.tsx` | Box, Text, etc. |
| Dashboard | `src/webview/pages/Dashboard.tsx` | Overview, quick actions, stats |
| AlgorithmLibrary | `src/webview/pages/AlgorithmLibrary.tsx` | Search/filter |
| AlgorithmDetail | `src/webview/pages/AlgorithmDetail.tsx` | Theory/code/complexity |
| AlgorithmVisualizer | `src/webview/pages/AlgorithmVisualizer.tsx` | Playback UI |
| ComplexityAnalyzerPage | `src/webview/pages/ComplexityAnalyzerPage.tsx` | Analysis |
| PerformanceLabPage | `src/webview/pages/PerformanceLabPage.tsx` | Benchmarks |
| AlgorithmComparisonPage | `src/webview/pages/AlgorithmComparisonPage.tsx` | Comparison |
| CodePlaygroundPage | `src/webview/pages/CodePlaygroundPage.tsx` | C playground |
| PracticePage | `src/webview/pages/PracticePage.tsx` | Practice centre |
| QuizPage | `src/webview/pages/QuizPage.tsx` | Quiz |
| CodingChallengesPage | `src/webview/pages/CodingChallengesPage.tsx` | Challenges |
| PracticalPreparationPage | `src/webview/pages/PracticalPreparationPage.tsx` | Practicals |
| LearningProgressPage | `src/webview/pages/LearningProgressPage.tsx` | Progress |
| AIAssistant | `src/webview/pages/AIAssistant.tsx` | AI chat |
| OnboardingPage | `src/webview/pages/OnboardingPage.tsx` | Onboarding |

AI sub-components: `AIMessage`, `AIMarkdown`, `AIProviderSettings`,
`AIVisualizationAssistant`, `AIPracticeTools`, `AIQuestionReview`,
`AIContextPublisher`.

Complexity sub-components: `ComplexitySummary`, `ComplexityDerivation`,
`ComplexityChart`, `ComplexityGrowthChart`, `BenchmarkResults`,
`ComparisonResultsTable`, `ComplexityReportPreview`.

Playground sub-components: `CodeEditor`, execution/console components.

### 22.2 Host components

| Component | File | Responsibility |
|---|---|---|
| Extension entry | `src/extension/extension.ts` | Activation |
| Command registration | `src/extension/commands/index.ts` | Commands, panels, routing, webview HTML/CSP |
| AI handler | `src/extension/ai/message-handler.ts` | AI message orchestration |
| Playground handler | `src/extension/playground/message-handler.ts` | Playground messages |
| Practice handler | `src/extension/practice/message-handler.ts` | Practice messages |

```mermaid
graph TD
    APP["App"] --> PAGES["Pages"]
    PAGES --> COMPS["Components"]
    COMPS --> HOOKS["Hooks"]
    HOOKS --> SERVICES["Services"]
```

## Code References

- `src/webview/**`, `src/extension/**`.

## Related Files

- [22-Component-Documentation.md](./22-Component-Documentation.md) (this file),
  [23-Module-Documentation.md](./23-Module-Documentation.md),
  [10-Frontend-Architecture.md](./10-Frontend-Architecture.md).

## Dependencies

- React, design tokens, core services, message protocol.

## Recommendations

- Keep components presentational; extract containers.

## Future Improvements

- Storybook-style component documentation.

---

**Evidence used:** `src/webview/**`, `src/extension/**`.

**Unable to determine from repository:** formal component API catalog beyond above.
