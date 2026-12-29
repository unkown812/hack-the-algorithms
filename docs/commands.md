# Commands

Registered via `src/extension/extension.ts`:

- `hack-the-algorithm.openDashboard` — main learning dashboard (navigable view).
- `hack-the-algorithm.openAlgorithmLibrary` — browse all algorithms.
- `hack-the-algorithm.openCodePlayground` — write, compile, run C programs.
- `hack-the-algorithm.openPractice` — quizzes, challenges, practical prep.
- `hack-the-algorithm.openAIAssistant` — ask about algorithms/code/complexity/exams.
- `hack-the-algorithm.openProgress` — learning stats, achievements, revisions.
- `hack-the-algorithm.openOnboarding` — guided tour.
- Editor actions (triggered after selecting code): `explain`, `function`, `pseudocode`, `bugs`, `improve`, `complexity`, `documentation`.

Message handlers route incoming messages to the appropriate phase (dashboard, library, playground, practice, AI, approved questions).
