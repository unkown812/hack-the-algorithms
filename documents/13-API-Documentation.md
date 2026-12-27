# 13 — API Documentation

## Purpose

To document the internal and external interfaces of the repository, including the
webview message protocol.

## Overview

Two API surfaces exist:

1. **VS Code Extension API** (host side): commands, views, configuration,
   `vscode` module external to the bundle.
2. **Webview Message Protocol:** string-typed message names defined in
   `src/shared/constants/index.ts` and implemented across host and webview.

## Detailed Sections

### 13.1 Webview message protocol

**General / algorithm:**

| Direction | Message type | Purpose |
|---|---|---|
| webview→host | `GET_ALGORITHMS` | Request algorithm list |
| host→webview | `ALGORITHMS_DATA` | Algorithm list |
| webview→host | `GET_ALGORITHM_DETAIL` | Request detail |
| host→webview | `ALGORITHM_DETAIL` | Algorithm detail |
| webview→host | `SEARCH_ALGORITHMS` / `FILTER_BY_CATEGORY` | Query / category filter |
| webview→host | `OPEN_ALGORITHM` / `OPEN_VIEW` | Navigation |
| webview→host | `DAA_WEBVIEW_READY` | Readiness handshake |

**Playground (Phase 5):**

| Direction | Message types |
|---|---|
| webview→host | `GET_COMPILER_STATUS`, `REFRESH_COMPILER`, `UPDATE_COMPILER_CONFIG`, `COMPILE_PROGRAM`, `RUN_PROGRAM`, `STOP_PROGRAM`, `RUN_TESTS`, `SAVE_PROGRAM`, `LOAD_PROGRAM`, `OPEN_PROGRAM_FILE`, `DELETE_PROGRAM`, `LIST_PROGRAMS`, `SAVE_TEST_CASES`, `LOAD_TEST_CASES`, `GET_HISTORY`, `CLEAR_HISTORY`, `START_DEBUGGING`, `DEBUG_ACTION`, `STOP_DEBUGGING`, `GET_DEBUG_STATE` |
| host→webview | `COMPILER_STATUS`, `COMPILE_RESULT`, `EXECUTION_RESULT`, `TEST_RESULT`, `PROGRAM_SAVED`, `PROGRAMS_LIST`, `TEST_CASES_LOADED`, `HISTORY_LOADED`, `DEBUG_STATE_CHANGED`, `TRACE_EVENT_RECEIVED`, `PLAYGROUND_ERROR` |

**Practice (Phase 6):** request types — `GET_PRACTICE_OVERVIEW`, `GET_QUESTIONS`,
`START_QUIZ`, `ANSWER_QUIZ`, `MARK_QUESTION`, `SUBMIT_QUIZ`, `ABANDON_QUIZ`,
`GET_ACTIVE_QUIZ`, `GET_CHALLENGES`, `GET_CHALLENGE`, `SUBMIT_CHALLENGE`,
`GET_REFERENCE_SOLUTION`, `GET_PRACTICALS`, `GET_PRACTICAL`, `GET_MOCK_EXAMS`,
`RECORD_MOCK_EXAM`, `GET_VIVA`, `TOGGLE_BOOKMARK`, `GET_BOOKMARKS`, `GET_PROGRESS`,
`RESET_PROGRESS`, `EXPORT_PROGRESS`, `IMPORT_PROGRESS`, `RECORD_ALGORITHM_EXPLORED`;
result types — `PRACTICE_OVERVIEW`, `QUESTIONS_LOADED`, `QUIZ_STARTED`,
`QUIZ_RESULT`, `CHALLENGES_LOADED`, `CHALLENGE_LOADED`, `CHALLENGE_RESULT`,
`PRACTICALS_LOADED`, `PRACTICAL_LOADED`, `MOCK_EXAMS_LOADED`, `VIVA_LOADED`,
`BOOKMARKS_LOADED`, `PROGRESS_LOADED`, `PRACTICE_ERROR`.

**AI (Phase 7+):** request — `GET_AI_STATUS`, `SAVE_AI_CONFIG`, `SET_API_KEY`,
`CLEAR_API_KEY`, `TEST_PROVIDER`, `ASK_ASSISTANT`, `CANCEL_AI_REQUEST`,
`GET_CONVERSATIONS`, `NEW_CONVERSATION`, `OPEN_CONVERSATION`,
`DELETE_CONVERSATION`, `CLEAR_CONVERSATIONS`, `SET_CONVERSATION_MODE`,
`GENERATE_VIVA`, `GENERATE_QUESTIONS`, `GET_LEARNING_ADVICE`,
`GET_QUESTION_DRAFTS`, `REVIEW_QUESTION_DRAFT`, `DELETE_QUESTION_DRAFT`,
`CLEAR_REJECTED_DRAFTS`; response — `AI_STATUS`, `AI_CONFIG_SAVED`, `AI_KEY_SAVED`,
`AI_TEST_RESULT`, `AI_RESPONSE`, `AI_RESPONSE_STARTED`, `AI_CHUNK`, `AI_ERROR`,
`AI_CONVERSATIONS`, `AI_CONVERSATION_LOADED`, `AI_EDITOR_REQUEST`,
`AI_QUESTION_DRAFTS`, `AI_LEARNING_ADVICE`.

**Playback:** `STEP_CHANGED`, `PLAYBACK_STARTED`, `PLAYBACK_PAUSED`,
`PLAYBACK_RESUMED`, `PLAYBACK_RESET`, `PLAYBACK_COMPLETED`.

### 13.2 AI provider contracts

- OpenAI chat completions (streaming via server-sent events).
- Gemini generate-content/streaming.
- Local model server (Ollama-compatible, newline-delimited JSON).
- Local knowledge base (offline retrieval).

```mermaid
flowchart LR
    W["Webview"] -->|"POST_MESSAGE"| H["Extension Host"]
    H -->|"RESPONSE"| W
```

## Code References

- `src/shared/constants/index.ts`, `src/webview/utils/index.ts`,
  `src/core/ai/**`.

## Related Files

- [11-Backend-Architecture.md](./11-Backend-Architecture.md),
  [14-Authentication.md](./14-Authentication.md).

## Dependencies

- VS Code postMessage API.

## Recommendations

- Replace stringly-typed protocol with discriminated union types.

## Future Improvements

- Typed request/response generics per domain.

---

**Evidence used:** `src/shared/constants/index.ts`, `src/webview/App.tsx`,
`src/core/ai/**`.

**Unable to determine from repository:** rate limits or SLAs of external providers.
