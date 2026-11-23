# 13 — API Documentation

## Purpose

Document every programmatic interface in the repository: the webview↔extension-host
message protocol, the VS Code contribution points, and the public TypeScript service
APIs in `src/core` and `src/extension`. There is no HTTP/REST/GraphQL API.

## Overview

Three interfaces exist:

1. **VS Code contribution API** — commands, views, menus, configuration (`package.json`).
2. **Webview message protocol** — JSON envelopes over `postMessage`, namespaced into
   core, playground, practice and AI messages (`src/shared/constants/index.ts`).
3. **TypeScript module APIs** — classes/functions in `src/core` and `src/extension`
   consumed by the host, the webview and tests.

## Detailed sections

### 1. Message envelope

```ts
interface WebviewMessage { type: string; payload?: unknown }
interface ExtensionMessage { type: string; payload?: unknown }
```

- Host receives via `panel.webview.onDidReceiveMessage`.
- Host sends via `panel.webview.postMessage`, queued until `DAA_WEBVIEW_READY`.
- Webview sends via `acquireVsCodeApi().postMessage` (wrapped by `postToExtension`).
- Unknown types are ignored.

### 2. Core messages

| Direction | Type | Payload | Response |
|---|---|---|---|
| WV→Host | `GET_ALGORITHMS` | — | `ALGORITHMS_DATA` (`Algorithm[]`) |
| WV→Host | `GET_ALGORITHM_DETAIL` | `{ algorithmId }` | `ALGORITHM_DETAIL` (`Algorithm \| undefined`) |
| WV→Host | `EXPORT_REPORT` | `{ content, fileName, languageId }` | native save dialog; no reply |
| WV→Host | `DAA_WEBVIEW_READY` | — | flushes queued messages |
| Host→WV | `OPEN_VIEW` | `{ view }` | navigation |
| Host→WV | `ALGORITHMS_DATA` | `Algorithm[]` | — |
| Host→WV | `ALGORITHM_DETAIL` | `Algorithm` | — |
| Host→WV | `AI_EDITOR_REQUEST` | `{ action, code, fileName }` | opens assistant |

`OPEN_VIEW` allow-list in the webview: `dashboard`, `library`, `detail`, `visualizer`,
`analyzer`, `performance`, `comparison`, `playground`, `practice`, `quiz`, `challenges`,
`practicals`, `progress`, `ai-assistant`. `onboarding` is **not** in the list (known
issue).

### 3. Playground protocol (`PLAYGROUND_MESSAGES`)

#### Webview → host

| Type | Payload (inferred from handler) | Response |
|---|---|---|
| `GET_COMPILER_STATUS` | — | `COMPILER_STATUS` |
| `REFRESH_COMPILER` | — | `COMPILER_STATUS` |
| `UPDATE_COMPILER_CONFIG` | `{ configuration }` | `COMPILER_STATUS` |
| `COMPILE_PROGRAM` | `{ source, configuration, fileName? }` | `COMPILE_RESULT` |
| `RUN_PROGRAM` | `{ source, stdin, configuration, execution }` | `EXECUTION_RESULT` |
| `STOP_PROGRAM` | `{ sessionId? }` | — |
| `RUN_TESTS` | `{ source, testCases, configuration, execution }` | `TEST_RESULT` |
| `SAVE_PROGRAM` | `{ programId, name, source, algorithmId? }` | `PROGRAM_SAVED` |
| `LOAD_PROGRAM` | `{ programId }` | `PROGRAM_SAVED`-family |
| `OPEN_PROGRAM_FILE` | `{ programId }` | opens editor |
| `DELETE_PROGRAM` | `{ programId }` | `PROGRAMS_LIST` |
| `LIST_PROGRAMS` | — | `PROGRAMS_LIST` |
| `SAVE_TEST_CASES` | `{ programId, testCases }` | — |
| `LOAD_TEST_CASES` | `{ programId }` | `TEST_CASES_LOADED` |
| `GET_HISTORY` | `{ limit? }` | `HISTORY_LOADED` |
| `CLEAR_HISTORY` | — | `HISTORY_LOADED` |
| `START_DEBUGGING` | `{ source, configuration, breakpoints }` | `DEBUG_STATE_CHANGED` |
| `DEBUG_ACTION` | `{ action, ... }` | `DEBUG_STATE_CHANGED` |
| `STOP_DEBUGGING` | — | `DEBUG_STATE_CHANGED` |
| `GET_DEBUG_STATE` | — | `DEBUG_STATE_CHANGED` |

#### Host → webview

`COMPILER_STATUS`, `COMPILE_RESULT`, `EXECUTION_RESULT`, `TEST_RESULT`,
`PROGRAM_SAVED`, `PROGRAMS_LIST`, `TEST_CASES_LOADED`, `HISTORY_LOADED`,
`DEBUG_STATE_CHANGED`, `TRACE_EVENT_RECEIVED`, `PLAYGROUND_ERROR`.

Exact payload shapes are defined in `src/core/playground/types.ts` and produced by
`PlaygroundService`/`message-handler.ts`; this document does not invent fields beyond
those types.

### 4. Practice protocol (`PRACTICE_MESSAGES`)

#### Webview → host

| Type | Purpose | Response |
|---|---|---|
| `GET_PRACTICE_OVERVIEW` | Counts and summaries | `PRACTICE_OVERVIEW` |
| `GET_QUESTIONS` | Filtered bank | `QUESTIONS_LOADED` |
| `START_QUIZ` | Create attempt | `QUIZ_STARTED` |
| `ANSWER_QUIZ` | Record answer | — (may include judgement) |
| `MARK_QUESTION` | Toggle review flag | `QUIZ_STARTED`-family |
| `SUBMIT_QUIZ` | Score attempt | `QUIZ_RESULT` |
| `ABANDON_QUIZ` | Keep resumable state | — |
| `GET_ACTIVE_QUIZ` | Resume | `QUIZ_STARTED` |
| `GET_CHALLENGES` | Filtered list | `CHALLENGES_LOADED` |
| `GET_CHALLENGE` | Public challenge | `CHALLENGE_LOADED` |
| `SUBMIT_CHALLENGE` | Compile/run all tests | `CHALLENGE_RESULT` |
| `GET_REFERENCE_SOLUTION` | Reveal solution | `CHALLENGE_LOADED`-family |
| `GET_PRACTICALS` | List | `PRACTICALS_LOADED` |
| `GET_PRACTICAL` | Mode-specific view | `PRACTICAL_LOADED` |
| `GET_MOCK_EXAMS` | List | `MOCK_EXAMS_LOADED` |
| `RECORD_MOCK_EXAM` | Store result | `PRACTICE_OVERVIEW`-family |
| `GET_VIVA` | Viva questions | `VIVA_LOADED` |
| `TOGGLE_BOOKMARK` | Add/remove | `BOOKMARKS_LOADED` |
| `GET_BOOKMARKS` | List | `BOOKMARKS_LOADED` |
| `GET_PROGRESS` | Derived progress | `PROGRESS_LOADED` |
| `RESET_PROGRESS` | Clear data | `PROGRESS_LOADED` |
| `EXPORT_PROGRESS` | JSON export | native dialog |
| `IMPORT_PROGRESS` | JSON import | `PROGRESS_LOADED` |
| `RECORD_ALGORITHM_EXPLORED` | Track exploration | — |

#### Host → webview

`PRACTICE_OVERVIEW`, `QUESTIONS_LOADED`, `QUIZ_STARTED`, `QUIZ_RESULT`,
`CHALLENGES_LOADED`, `CHALLENGE_LOADED`, `CHALLENGE_RESULT`, `PRACTICALS_LOADED`,
`PRACTICAL_LOADED`, `MOCK_EXAMS_LOADED`, `VIVA_LOADED`, `BOOKMARKS_LOADED`,
`PROGRESS_LOADED`, `PRACTICE_ERROR`.

### 5. AI protocol (`AI_MESSAGES`)

#### Webview → host

| Type | Payload | Response |
|---|---|---|
| `GET_AI_STATUS` | — | `AI_STATUS` `{ statuses, config, issues }` |
| `SAVE_AI_CONFIG` | `{ config }` | `AI_CONFIG_SAVED` |
| `SET_API_KEY` | `{ provider, apiKey }` | `AI_KEY_SAVED` (statuses only) |
| `CLEAR_API_KEY` | `{ provider }` | `AI_KEY_SAVED` |
| `TEST_PROVIDER` | — | `AI_TEST_RESULT` |
| `ASK_ASSISTANT` | `{ requestId, question, mode, task, conversationId, selection, includeProgress, regenerate }` | `AI_RESPONSE_STARTED` → `AI_CHUNK`* → `AI_RESPONSE` / `AI_ERROR` |
| `CANCEL_AI_REQUEST` | `{ requestId }` | aborts, no response |
| `GET_CONVERSATIONS` | — | `AI_CONVERSATIONS` |
| `NEW_CONVERSATION` | `{ mode }` | `AI_CONVERSATION_LOADED` |
| `OPEN_CONVERSATION` | `{ conversationId }` | `AI_CONVERSATION_LOADED` |
| `DELETE_CONVERSATION` | `{ conversationId }` | `AI_CONVERSATIONS` |
| `CLEAR_CONVERSATIONS` | — | `AI_CONVERSATIONS` |
| `SET_CONVERSATION_MODE` | `{ conversationId, mode }` | — |
| `GENERATE_VIVA` | `{ question, mode, ... }` | routed through `ASK_ASSISTANT` |
| `GENERATE_QUESTIONS` | `{ request: AIQuestionRequest }` | `AI_QUESTION_DRAFTS` |
| `GET_LEARNING_ADVICE` | — | `AI_LEARNING_ADVICE` |
| `GET_QUESTION_DRAFTS` | — | `AI_QUESTION_DRAFTS` |
| `REVIEW_QUESTION_DRAFT` | `{ draftId, action, note? }` | `AI_QUESTION_DRAFTS` |
| `DELETE_QUESTION_DRAFT` | `{ draftId }` | `AI_QUESTION_DRAFTS` |
| `CLEAR_REJECTED_DRAFTS` | — | `AI_QUESTION_DRAFTS` |

#### Host → webview

`AI_STATUS`, `AI_CONFIG_SAVED`, `AI_KEY_SAVED`, `AI_TEST_RESULT`, `AI_RESPONSE`,
`AI_RESPONSE_STARTED`, `AI_CHUNK`, `AI_ERROR`, `AI_CONVERSATIONS`,
`AI_CONVERSATION_LOADED`, `AI_EDITOR_REQUEST`, `AI_QUESTION_DRAFTS`,
`AI_LEARNING_ADVICE`.

`AI_CHUNK` payload: `{ requestId, text, done? }`.
`AI_RESPONSE` payload includes `response`, `warnings`, `contextWithheld`,
`contextTruncated`, `suggestions`, `conversationId`.

### 6. Service APIs (TypeScript)

#### `AIService` (`src/core/ai/AIService.ts`)

```ts
constructor(resolveProvider: ProviderResolver, getConfiguration: () => AIProviderConfig)
ask(request: AskRequest): Promise<AskResult>
generateQuestions(request: AIQuestionRequest, signal?: AbortSignal): Promise<{candidates, raw, warnings}>
getSuggestions(context?: { algorithmId?: string; task?: string }): Array<{id,text,task?}>
readonly conversations: AIConversationManager
```

`AskRequest`: `question`, `mode?`, `selection?`, `conversationId?`, `task?`,
`regenerate?`, `signal?`, `onChunk?`.
`AskResult`: `response`, `warnings`, `context`, `conversationId`, `contextWithheld`,
`contextTruncated`, `streamed`.

#### `PracticeService` (`src/core/practice/PracticeService.ts`)

```ts
constructor(store: LearningDataStore, executionService?: ExecutionService, extraQuestions?: () => Question[])
getQuestions(filter?): Question[]
getQuestion(id): Question | undefined
evaluate(questionId, answer): Evaluation | undefined
getQuizPresets(): QuizConfig[]
previewQuiz(config): { questions, scoring }
startQuiz(config): { attempt, questions, scoring }
answerQuiz(attemptId, questionId, answer): { correct, explanation } | undefined
markQuestion(attemptId, questionId, marked): string[]
submitQuiz(attemptId): QuizResult | undefined
abandonQuiz(attemptId): void
getActiveQuiz(): QuizAttempt | undefined
getChallenges(filter?): PublicChallenge[]
getChallenge(id): PublicChallenge | undefined
getReferenceSolution(id): string | undefined
submitChallenge(challengeId, source, options?): Promise<{ submission, feedback } | undefined>
getSubmissions(): ChallengeSubmission[]
getPracticals(category?): PracticalSummary[]
getPractical(id, mode, revealed?): PracticalView | undefined
getMockExams(): MockExam[]
recordMockExam(examId, results, startedAt): MockExamResult | undefined
getVivaQuestions(topic?): VivaQuestion[]
getRandomVivaQuestion(seed, topic?): VivaQuestion | undefined
getBookmarks(filter?): Bookmark[]
toggleBookmark(bookmark): Bookmark[]
getProgress(): ProgressSummary
recordAlgorithmExplored(id): void
reset(): void
exportJson(): string
importJson(json): { imported: boolean; error?: string }
migrate(): { migrated: boolean; notes: string[] }
```

#### `LearningDataStore`

```ts
constructor(persistence: LearningPersistence)
read(): LearningData
write(data: LearningData): void
update(change: (data) => LearningData): LearningData
reset(): void
exportJson(): string
importJson(json): { imported: boolean; error?: string }
```

Statics: `LEARNING_DATA_VERSION`, `createEmptyLearningData()`,
`normalizeLearningData(value)`.

#### `VisualizationEngine`

```ts
registerGenerator(algorithmId, generator): void
hasGenerator(id): boolean
getGenerator(id): TraceGenerator | undefined
generateTrace(id, input, config?): { trace: AlgorithmTrace | null; error?: string }
getRegisteredAlgorithmIds(): string[]
```

`TraceGenerator`: `generate`, `validateInput`, `getDefaultInput`, `getPseudocode`.

#### `ExecutionService`

```ts
constructor(compiler: GCCCompiler, processManager?: ProcessManager)
compile(source, configuration, workingDirectory?, fileName?): CompileOutcome
runBinary(binaryPath, request): Promise<ExecutionResult>
compileAndRun(request): Promise<ExecutionResult>
compileOnce(source, configuration, fileName?): Promise<{ outcome, workingDirectory }>
static cleanup(directory): void
```

#### `GCCCompiler`

```ts
constructor(compiler: CompilerInfo)
isUsable(): boolean
compile(request: CompileRequest): CompileOutcome
static formatCommandLine(args: string[]): string
```

Supporting exports: `validateExtraArgs(args)`, `buildCompilerArgs(config)`,
`CompilerArgumentError`.

#### `ProcessManager`

```ts
run(options: RunOptions): Promise<RunOutcome>
```

Supporting exports: `buildSanitizedEnv`, `createWorkingDirectory`,
`removeWorkingDirectory`, `killProcessTree`.

#### `AISecretStorage`

```ts
getApiKey(providerId): Promise<string | undefined>
setApiKey(providerId, key): Promise<void>
clearApiKey(providerId): Promise<void>
hasApiKey(providerId): Promise<boolean>
```

### 7. VS Code contribution API

| Contribution | Values |
|---|---|
| Commands | 12 (5 navigation, 7 AI editor) |
| Views container | `daa-companion` (activity bar, `media/icon.png`) |
| View | `daa-companion.explorer` ("Algorithm Explorer") |
| Menus | `editor/context` group `daa-ai@1..7` |
| Configuration | `daaCompanion.ai.{provider,model,temperature,maxTokens,timeoutMs,maxContextMessages,maxContextCharacters,useLocalResources,allowExternalContext,streaming,localBaseUrl}` |
| Activation | `onCommand` ×5, `onView:daa-companion.explorer` |

### 8. Error contracts

| Namespace | Error message | Payload |
|---|---|---|
| Playground | `PLAYGROUND_ERROR` | message (+ optional context) |
| Practice | `PRACTICE_ERROR` | message |
| AI | `AI_ERROR` | `{ requestId?, message, provider? }` |

Provider errors are normalised to human-readable text by `describeProviderError` for
`not-configured`, `invalid-key`, `network`, `rate-limit`, `timeout`, `cancelled`,
`unsupported-model`, `empty-response`, `malformed-response`, `server`.

## Code References

| Interface | File |
|---|---|
| Message constants | `src/shared/constants/index.ts` |
| Shared envelopes | `src/shared/types/index.ts` |
| Core routing | `src/extension/commands/index.ts` |
| Playground handler | `src/extension/playground/message-handler.ts` |
| Practice handler | `src/extension/practice/message-handler.ts` |
| AI handler | `src/extension/ai/message-handler.ts` |
| AI types | `src/core/ai/types/index.ts` |
| Practice types | `src/core/practice/types.ts` |
| Playground types | `src/core/playground/types.ts` |
| Webview wrapper | `src/webview/utils/index.ts` |

## Related Files

- `documents/11-Backend-Architecture.md`
- `documents/18-Data-Flows.md`
- `documents/20-Low-Level-Design.md`
- `documents/26-Environment-Configuration.md`

## Dependencies

VS Code webview messaging API; TypeScript structural types. No schema validation
library; payloads are cast at the boundary.

## Recommendations

1. Replace `unknown` payload casts with runtime validators (zod/io-ts or hand-written
   guards) for all inbound messages.
2. Generate a discriminated union from the constants to prevent drift.
3. Document exact payload shapes per message using the source types.
4. Add a protocol version/handshake field for forward compatibility.
5. Include `onboarding` in the navigable view set or remove the deep link.

## Future Improvements

- A machine-readable protocol schema (JSON Schema) for tests and documentation.
- Typed request/response helper with correlation ids.
- Contract tests that assert every constant is handled by exactly one router.

## See also

- [12-Database-Design.md](./12-Database-Design.md)
- [14-Authentication.md](./14-Authentication.md)
- [29-Security.md](./29-Security.md)
