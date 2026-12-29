# Project Structure

```
src/
  extension/
    extension.ts          — entry point, activation/deactivation
    commands/index.ts     — registered commands
    providers/index.ts    — TreeDataProvider for AlgorithmExplorer
    services/
      algorithm-service.ts
      AISecretStorage.ts
      ApprovedQuestionService.ts
      ...
  webview/
    App.tsx               — main webview page
    index.tsx             — injected content
    hooks/...
    pages/...             — Dashboard, Library, Visualizer, Analyzer, PerformanceLab, Onboarding, LearningProgressPage, QuizPage, PracticePage, ComplexityAnalyzerPage, CodingChallengesPage, AlgorithmVisualizerPage, AlgorithmLibraryPage, AlgorithmDetailPage, AIAssistantPage, PlaygroundPage, AlgorithmComparisonPage, CodePlaygroundPage, PracticalPreparationPage, PerformanceLabPage, LearningProgressPage, Dashboard.tsx
  core/
    algorithms/
      registry.ts         — getAllAlgorithms(), getAlgorithmById()
    visualization/
      generators/...
    playground/
      templates.ts        — code playground templates
      referenceImplementations.ts
    ai/
      message-handler.ts  — AI conversation handlers
    questions/
      QuestionRegistry.ts, graphs.ts, fundamentals.ts, code-exercises.ts, AnswerEvaluator.ts, algorithms.ts
    challenges/
      challenges.ts       — ChallengeRegistry, ChallengeEvaluator
    practicals/
      VivaQuestionService.ts, PracticalExamService.ts, MockExamEngine.ts
    assessment/
      AssessmentEngine.ts
  shared/
    constants/index.ts   — command aliases, view types, messages
    utils/index.ts
  bookmarks/BookmarkService.ts
  achievements/AchievementService.ts
  testing/TestRunner.ts, TestCaseRegistry.ts, OutputComparator.ts, CaseRegistry.ts
  visualisation/generators/sorting/...
  storage/LearningDataStore.ts
  ai/AIRetrievalService.ts, AIResponseValidator.ts, AIConfiguration.ts, AIContextBuilder.ts, AIEmbeddingIndex.ts, AIProvider.ts, AIProviderManager.ts
  playground/message-handler.ts
  practices/MockExamEngine.ts, PracticalExamService.ts, VivaQuestionService.ts
  challenges/ChallengeRegistry.ts, ChallengeEvaluator.ts
  core/practicals/Practicals.ts, TopicProgressTracker.ts, RevisionRecommendationService.ts, PerformanceAnalyzer.ts
  algorithms/sorting/bubble-sort.ts, quick-sort.ts, merge-sort.ts, insertion-sort.ts, selection-sort.ts, linear-search.ts, helpers.ts, index.ts, registry.ts
  questions/fundamentals.ts, code-exercises.ts, AnswerEvaluator.ts, algorithms.ts, graph.ts
  core/achievements/AchievementRegistry.ts
  webview/hooks/useVisualization.ts, usePractice.ts, usePlayback.ts, useAI.ts
  ui/types/index.ts, webview/types/index.ts
  extras: program-storage.ts, ApprovedQuestionService.ts, AISecretStorage.ts, AIProviderManager.ts

Webview pages live under src/webview/pages/:
  Dashboard.tsx, Library.tsx, Visualizer.tsx, AlgorithmDetail.tsx, ComparisonPage.tsx,
  PlaygroundPage.tsx, PracticePage.tsx, PerformanceLabPage.tsx, OnboardingPage.tsx,
  LearningProgressPage.tsx, ComplexityAnalyzerPage.tsx, CodingChallengesPage.tsx,
  AlgorithmVisualizer.tsx, AlgorithmLibrary.tsx, AlgorithmComparisonPage.tsx,
  AIAssistant.tsx, QuizPage.tsx, PracticalPreparationPage.tsx

Config: Theme.ts (palette, typography, spacing), sconfig.json, vitest.config.ts, esbuild.js, tsconfig.json, .eslintrc.json, .prettierrc.
CI: GitHub Actions (`ci.yml`) → checkout, setup-node, npm ci, check-types, lint, compile, test.
PreLaunchTask: `npm:compile`.
```
