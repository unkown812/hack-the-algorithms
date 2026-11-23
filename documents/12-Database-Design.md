# 12 — Database Design

## Purpose

Describe how the extension persists data. The repository contains **no DBMS, ORM,
schema migration framework or SQL**. This document therefore documents the logical data
model, physical stores, versioning, normalisation behaviour and query patterns that
replace a database.

## Overview

Persistence is delegated to VS Code storage APIs and the workspace filesystem:

| Store | Physical location | Owner |
|---|---|---|
| Learning data | `context.globalState['daa.learningData']` | `LearningDataStore` |
| Program files | `.daa-playground/programs/*.c` (workspace) or global storage `programs/` | `VSCodeProgramStorage` |
| Program index | `workspaceState['daa.playground.programs']` | `VSCodeProgramStorage` |
| Playground test cases | `workspaceState['daa.playground.testCases']` | `VSCodeProgramStorage` |
| Execution history | `globalState['daa.playground.history']` (max 50) | `VSCodeProgramStorage` |
| AI credentials | `SecretStorage['daa.ai.key.<provider>']` | `AISecretStorage` |
| AI settings | VS Code configuration `daaCompanion.ai.*` | VS Code |
| Approved/draft questions | Host service state (via `ApprovedQuestionService` / `QuestionDraftService`) | Host |

The single versioned aggregate is `LearningData` (`version: 1`).

## Detailed sections

### 1. Entity-relationship model (logical)

```mermaid
erDiagram
  LEARNING_DATA ||--o{ QUIZ_ATTEMPT : records
  LEARNING_DATA ||--o{ ASSESSMENT_RESULT : records
  LEARNING_DATA ||--o{ CHALLENGE_SUBMISSION : records
  LEARNING_DATA ||--o{ PRACTICAL_SESSION : records
  LEARNING_DATA ||--o{ MOCK_EXAM_RESULT : records
  LEARNING_DATA ||--o{ BOOKMARK : stores
  LEARNING_DATA ||--o{ EARNED_ACHIEVEMENT : stores
  LEARNING_DATA ||--o{ TOPIC_PROGRESS : derives
  LEARNING_DATA ||--|| LEARNING_STATISTICS : derives
  LEARNING_DATA ||--o{ QUESTION_COUNTER : counts
  QUIZ_ATTEMPT ||--o{ QUIZ_ANSWER : contains
  QUIZ_ATTEMPT ||--o{ MARKED_QUESTION : marks
  CHALLENGE_SUBMISSION ||--o{ CHALLENGE_TEST_RESULT : contains
  PRACTICAL_SESSION }o--|| PRACTICAL : refers
  MOCK_EXAM_RESULT }o--|| MOCK_EXAM : refers
  BOOKMARK }o--|| BOOKMARK_TARGET : points_to
  ACHIEVEMENT ||--|| EARNED_ACHIEVEMENT : awarded_as
```

### 2. `LearningData` schema

Source of truth: `src/core/practice/types.ts` and
`src/core/storage/LearningDataStore.ts`.

| Field | Type | Meaning | Derived? |
|---|---|---|---|
| `version` | number | Schema version (`1`) | no |
| `quizAttempts` | `QuizAttempt[]` | Every started/completed quiz | no |
| `assessments` | `AssessmentResult[]` | Unified assessment results | no |
| `submissions` | `ChallengeSubmission[]` | Coding challenge attempts | no |
| `practicalSessions` | `PracticalSession[]` | Practical attempts | no |
| `mockExams` | `MockExamResult[]` | Mock exam results | no |
| `bookmarks` | `Bookmark[]` | Saved items | no |
| `achievements` | `EarnedAchievement[]` | Awarded achievements | no (write-once) |
| `wrongAnswers` | `Record<questionId, number>` | Wrong-answer counts | yes |
| `correctAnswers` | `Record<questionId, number>` | Correct-answer counts | yes |
| `topicProgress` | `Record<topicId, TopicProgress>` | Aggregated topic state | yes |
| `exploredAlgorithms` | `string[]` | Opened algorithm ids | no |
| `statistics` | `LearningStatistics` | Aggregated counters | yes |
| `activeQuiz` | `QuizAttempt?` | Resumable unfinished quiz | no |
| `testCases` | `Record<programId, TestCase[]>` | Playground tests | no |

### 3. Key embedded entities

#### QuizAttempt

| Field | Type | Notes |
|---|---|---|
| `id` | string | `attempt-<base36 timestamp>` |
| `quizId`, `quizTitle`, `mode` | string | Preset or custom config |
| `startedAt`, `completedAt` | number | Epoch ms |
| `status` | `in-progress \| completed \| abandoned` | |
| `answers` | `Record<questionId, string \| string[]>` | |
| `questionIds` | string[] | Order of the quiz |
| `markedQuestionIds` | string[] | Review flags |
| `score`, `maxScore`, `accuracy` | number? | Set on submission |
| `correctCount`, `incorrectCount`, `unansweredCount` | number? | Set on submission |
| `durationSeconds` | number? | Derived |
| `topicBreakdown` | `Record<topic, {correct,total}>` | Derived |

#### ChallengeSubmission

| Field | Type | Notes |
|---|---|---|
| `id`, `challengeId`, `challengeTitle` | string | |
| `challengeCategory` | string? | Used for topic stats |
| `language` | string | `c` |
| `status` | `accepted \| wrong-answer \| compile-error \| runtime-error \| time-limit-exceeded \| partial` | |
| `passedTests`, `totalTests` | number | |
| `submittedAt`, `durationMs` | number | |
| `source` | string? | Submitted code |
| `testResults` | `ChallengeTestResult[]` | Per-case output |
| `diagnostics` | object[]? | Compiler diagnostics |

#### Bookmark

| Field | Type | Notes |
|---|---|---|
| `id` | string | |
| `kind` | `question \| challenge \| algorithm \| practical \| viva` | |
| `itemId` | string | Target id |
| `title`, `category` | string | Display |
| `createdAt` | number | |
| `reviewed` | boolean | Revision list state |

#### Achievement

Static catalogue (`AchievementRegistry.ts`) with 10 entries; earned records are
`{ id, earnedAt }`. Metrics: `algorithmsExplored`, `quizzesCompleted`,
`challengesSolved`, `challengesAccepted`, `questionsAnswered`, `topicsExplored`,
`practicalsCompleted`, `categoryChallengesAccepted`, `categoryCorrectAnswers`.

### 4. Derived data rules

`PracticeService.write()` enforces derivation before persistence:

```mermaid
flowchart LR
  A[raw data + change] --> B[recomputeTopicProgress]
  B --> C[computeStatistics]
  C --> D[AchievementService.evaluate]
  D --> E[LearningDataStore.write]
```

Consequences:

- Statistics cannot drift from events unless a bug exists in the derivation.
- Achievements are append-only and idempotence depends on `evaluate` filtering already
  earned ids.
- Importing data recomputes derived fields on the next write, not during import
  (`normalizeLearningData` preserves supplied derived objects).

### 5. Versioning and migration

| Mechanism | Behaviour |
|---|---|
| `LEARNING_DATA_VERSION` | `1` |
| Read path | `normalizeLearningData` merges defaults, drops malformed arrays/objects |
| Write path | always stamps the current version |
| Migration | `migrateLearningData(raw)` invoked by `PracticeService.migrate()` |
| Export | `exportJson()` → pretty-printed JSON |
| Import | `importJson()` parses and normalises; errors returned, never thrown |

Unknown future versions are not rejected by `normalizeLearningData`; they are preserved
as-is except for merged defaults. This is tolerant but means a downgrade is not
explicitly handled.

### 6. Query patterns (replacing SQL)

| Need | Implementation |
|---|---|
| Questions by category/topic/difficulty/type | `filterQuestions(filter)` in `QuestionRegistry` |
| Single question | `getQuestionById(id)` plus approved extras |
| Wrong-answer-driven revision | `revisionQuestionIds()` sorted by wrong count |
| Challenges by category/difficulty | `filterChallenges` |
| Bookmarks by kind/category | `BookmarkService.filter` |
| Topic performance | `recomputeTopicProgress` + `PerformanceAnalyzer` |
| Recommendations | `buildRecommendations` + complexity recommendation |
| Active quiz | `data.activeQuiz` |
| Program list | `Object.values(index).sort(by updatedAt)` |

There are no indexes. Datasets are small (79 questions, 23 challenges, tens of
attempts), so linear scans are appropriate.

### 7. Physical storage constraints

| Constraint | Implication |
|---|---|
| `globalState` is JSON-serialisable | No functions, Dates, Maps, Buffers |
| State size is not designed for megabytes | Execution history capped at 50 |
| `SecretStorage` is for secrets only | No learning data |
| Workspace state is per-folder | Test cases and program index do not follow the user across workspaces |
| Program sources are real files | Visible to Git unless ignored; no `.gitignore` entry was found for `.daa-playground` |
| First workspace folder only | Multi-root workspaces store programs in the first root |

### 8. Data integrity and failure handling

| Failure | Behaviour |
|---|---|
| Corrupt JSON in state | `normalizeLearningData` returns defaults for malformed fields |
| Missing arrays | Replaced with `[]` |
| Missing statistics | Defaults merged field by field |
| Invalid import file | `{ imported: false, error }`; existing data untouched |
| Deleted program file | `loadProgram` returns `null`; index may remain until delete |
| Program id with path characters | Sanitised to `_` |
| History growth | Truncated to 50 most recent |

### 9. Security and privacy of stored data

- No PII is required or collected.
- Program sources and outputs may contain sensitive user code; they remain local.
- API keys are isolated in the OS-backed SecretStorage.
- Export is user-initiated and writes wherever the user chooses.
- There is no automatic upload of learning data.

## Code References

| Concern | File |
|---|---|
| Aggregate types | `src/core/practice/types.ts` |
| Store/normalisation | `src/core/storage/LearningDataStore.ts` |
| Migration | `src/core/storage/DataMigrationService.ts` |
| Program storage | `src/extension/services/program-storage.ts` |
| Secrets | `src/extension/services/AISecretStorage.ts` |
| Achievement catalogue | `src/core/achievements/AchievementRegistry.ts` |
| Practice writes | `src/core/practice/PracticeService.ts` (`write`, `update`) |
| Question filters | `src/core/questions/QuestionRegistry.ts` |

## Related Files

- `documents/18-Data-Flows.md`
- `documents/29-Security.md`
- `documents/31-Scalability.md`
- `documents/43-Known-Issues.md`

## Dependencies

VS Code `Memento` (`globalState`, `workspaceState`), `SecretStorage`,
`workspace.fs`, and host filesystem. No external database driver.

## Recommendations

1. Add `.daa-playground/` to a documented ignore recommendation for users.
2. Validate imported `version` and refuse unsupported future versions explicitly.
3. Recompute derived fields during import to guarantee consistency.
4. Cap `submissions`, `assessments` and `quizAttempts` (or archive) to bound state size.
5. Add a schema test that round-trips a rich sample through normalise → write → read.

## Future Improvements

- Export/import per category (quizzes only, challenges only).
- Compression or archival for long histories.
- Optional cross-workspace progress sync via user-chosen file.
- A migrations registry with explicit version steps.

## See also

- [13-API-Documentation.md](./13-API-Documentation.md)
- [18-Data-Flows.md](./18-Data-Flows.md)
- [31-Scalability.md](./31-Scalability.md)
