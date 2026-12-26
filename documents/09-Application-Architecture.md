# 09 — Application Architecture

## Purpose

To describe application-level modules and use cases.

## Overview

Organized by capability areas aligned to the learning loop.

## Detailed Sections

### 9.1 Application modules

| Module | Use cases | Components |
|---|---|---|
| Dashboard | Overview | Dashboard, AppHeader, cards |
| Library | Browse/search | AlgorithmLibrary, AlgorithmCard |
| Detail | Theory/code/complexity | AlgorithmDetail |
| Visualizer | Playback | AlgorithmVisualizer, visualization components, useVisualization |
| Analyzer | Complexity | ComplexityAnalyzerPage, PerformanceLabPage, Comparison |
| Playground | Compile/run/debug | CodePlaygroundPage, playground components, PlaygroundService |
| Practice | Assessments | PracticePage, quiz/challenge/practical/progress components, PracticeService |
| AI | Tutor | AIAssistant, ai components, useAI |
| Onboarding | Learning path | OnboardingPage |

### 9.2 Layering

Pages compose components; components call hooks; hooks call services or post
messages to host; host delegates to core.

## Code References

- `src/webview/App.tsx`, `src/webview/pages/*`.

## Related Files

- [10-Frontend-Architecture.md](./10-Frontend-Architecture.md),
  [11-Backend-Architecture.md](./11-Backend-Architecture.md).

## Dependencies

- React, design tokens, core services.

## Recommendations

- Keep pages free of business logic.

## Future Improvements

- Feature-sliced organization.

---

**Evidence used:** `src/webview/App.tsx`, `src/webview/pages/*`.

**Unable to determine from repository:** formal use-case catalog beyond above.

---
