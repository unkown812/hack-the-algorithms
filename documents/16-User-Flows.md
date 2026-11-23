# 16 — User Flows

## Purpose

Describe the end-to-end journeys a user takes through the extension, with sequence and
navigation diagrams grounded in the implemented routes and message protocols.

## Overview

All flows begin in VS Code and enter the webview through a command, the Activity Bar or
an editor context menu. The webview then navigates among 15 route states. Privileged
steps (compile, run, debug, persist, AI) round-trip through the host.

## Detailed sections

### 1. First run

```mermaid
sequenceDiagram
  participant U as User
  participant VS as VS Code
  participant H as Host
  participant W as Webview
  U->>VS: Install extension
  U->>VS: Run "Open Dashboard" or click Activity Bar
  VS->>H: activate()
  H->>W: create panel + load bundle
  W->>H: GET_ALGORITHMS + DAA_WEBVIEW_READY
  H->>W: ALGORITHMS_DATA
  W->>U: Dashboard with quick actions
  U->>W: Click "Start onboarding"
  W->>U: Seven-module learning path
```

Entry points: command palette (`Open Dashboard`, `Onboarding`), Activity Bar tree
(`AI Learning Assistant`, `Practice Centre`, categories), dashboard quick actions.

### 2. Learn an algorithm

```mermaid
flowchart TD
  D[Dashboard] --> L[Library]
  L -->|search/filter| L
  L -->|select| DET[Detail]
  DET --> T[Theory]
  DET --> P[Pseudocode]
  DET --> C[C implementation]
  DET --> CX[Complexity + derivations]
  DET --> V[Visualize]
  DET --> A[Analyze]
  DET --> PERF[Performance lab]
  DET --> CMP[Compare]
  DET --> PG[Playground]
```

The detail page is the hub. It receives the `Algorithm` object already loaded in the
shell; no additional host round-trip is required unless the user arrived from a host
deep link (`ALGORITHM_DETAIL`).

### 3. Visualise an algorithm

```mermaid
sequenceDiagram
  participant U as User
  participant V as AlgorithmVisualizer
  participant Hk as useVisualization
  participant E as visualizationEngine
  U->>V: choose preset or enter input
  V->>Hk: generateTrace(input)
  Hk->>E: generateTrace(id, input)
  E-->>Hk: trace or error
  Hk-->>V: steps + counters
  U->>V: play / next / previous / jump / speed
  V->>Hk: control action
  Hk-->>V: currentStep
  V->>U: array, explanation, variables, counters, pseudocode line
```

Error path: invalid input returns `{ trace: null, error }`; the page shows the validation
message and keeps the editor usable.

### 4. Compile, run and debug C

```mermaid
sequenceDiagram
  participant U as User
  participant P as CodePlaygroundPage
  participant H as PlaygroundMessageHandler
  participant C as GCCCompiler
  participant X as ProcessManager
  participant G as GDBAdapter
  U->>P: edit C / set stdin / press Run
  P->>H: RUN_PROGRAM
  H->>C: compile(source, config)
  C-->>H: CompileOutcome
  alt compile failed
    H-->>P: EXECUTION_RESULT(status=compile-error)
  else compiled
    H->>X: run(binary, stdin, limits)
    X-->>H: stdout/stderr/exit/timeout
    H-->>P: EXECUTION_RESULT
  end
  U->>P: Start debugging
  P->>H: START_DEBUGGING
  H->>G: start + breakpoints
  G-->>H: stop events
  H-->>P: DEBUG_STATE_CHANGED
  U->>P: step / continue / inspect
  P->>H: DEBUG_ACTION
  H-->>P: new debug state + trace
```

### 5. Analyse complexity

```mermaid
flowchart TD
  DET[Detail] --> AN[ComplexityAnalyzerPage]
  AN --> THEO[Theoretical classes + derivations]
  AN --> CNT[Instrumented operation counts]
  AN --> SPACE[Space analysis]
  AN --> GROWTH[Growth across input sizes]
  AN --> REPORT[Generate report]
  REPORT --> EXPORT[Export MD/CSV/JSON via save dialog]
  DET --> PERF[PerformanceLabPage]
  PERF --> BENCH[Warm-up + trials]
  BENCH --> CHART[Measurements + statistics]
  DET --> CMP[ComparisonPage]
  CMP --> TABLE[Same-dataset comparison + family warning]
```

Report export is the only flow that writes a file through the host:
`EXPORT_REPORT` → `showSaveDialog` → `workspace.fs.writeFile` → open preview.

### 6. Practice a quiz

```mermaid
sequenceDiagram
  participant U as User
  participant P as PracticePage
  participant H as PracticeMessageHandler
  participant S as PracticeService
  U->>P: choose mode/preset
  P->>H: START_QUIZ(config)
  H->>S: startQuiz
  S-->>H: attempt + questions + scoring
  H-->>P: QUIZ_STARTED
  U->>P: answer / mark
  P->>H: ANSWER_QUIZ / MARK_QUESTION
  U->>P: submit
  P->>H: SUBMIT_QUIZ
  H->>S: submitQuiz
  S-->>H: QuizResult
  H-->>P: QUIZ_RESULT
  P->>U: score, accuracy, topic breakdown, revision
  U->>P: resume unfinished
  P->>H: GET_ACTIVE_QUIZ
```

Learning mode judges answers immediately; test mode withholds judgement until submit.
Abandoning keeps the attempt resumable (`activeQuiz`).

### 7. Solve a coding challenge

```mermaid
flowchart TD
  PR[Practice] --> CH[CodingChallengesPage]
  CH --> SEL[Select challenge]
  SEL --> EDIT[Write C solution]
  EDIT --> RUN[Run sample/practice]
  RUN --> SUB[Submit]
  SUB --> HOST[Compile + run public, practice, hidden tests]
  HOST --> ACC{All pass?}
  ACC -->|yes| OK[Accepted + reference solution optional]
  ACC -->|no| FB[Status + per-case feedback]
  FB --> EDIT
```

Hidden inputs are never displayed. Acceptance requires every test.

### 8. Prepare a practical / viva

```mermaid
flowchart TD
  PR[Practice] --> PP[PracticalPreparationPage]
  PP --> LIST[10 practicals]
  LIST --> MODE{Mode}
  MODE --> GUIDED[Guided: full paper]
  MODE --> INDEP[Independent: implement + test]
  MODE --> MOCK[Mock: timed paper]
  PP --> VIVA[27 viva questions + self assessment]
  PP --> EX[4 mock exams]
```

### 9. Use the AI assistant

```mermaid
sequenceDiagram
  participant U as User
  participant A as AIAssistant
  participant H as AIMessageHandler
  participant S as AIService
  participant P as Provider
  participant V as Validator
  U->>A: open assistant
  A->>H: GET_AI_STATUS
  H-->>A: providers, config, issues (no keys)
  U->>A: attach context (algorithm/step/code/results)
  U->>A: ask question
  A->>H: ASK_ASSISTANT
  H->>S: ask(selection, mode, task)
  S->>P: send/stream (local by default)
  P-->>S: answer
  S->>V: validate claims
  V-->>S: content + warnings
  S-->>H: response + sources + flags
  H-->>A: chunks then AI_RESPONSE
  A->>U: answer, sources, suggestions
  U->>A: stop / regenerate / change mode / review drafts
```

### 10. Editor code action

```mermaid
sequenceDiagram
  participant U as User
  participant VS as VS Code
  participant H as Host
  participant W as Webview
  U->>VS: select code → context menu → "Explain"
  VS->>H: command
  H->>H: getSelectedCode()
  H->>W: open assistant (deep link)
  H->>W: AI_EDITOR_REQUEST {action, code, fileName}
  W->>U: assistant with code attached
```

If the selection is empty, the host shows an information message and sends nothing.

### 11. Review generated questions

```mermaid
flowchart TD
  A[Assistant Practice tools] --> GEN[Generate N questions]
  GEN --> PARSE[Parse + validate]
  PARSE --> DRAFTS[Pending drafts]
  DRAFTS --> REVIEW{Review}
  REVIEW -->|approve| APPROVED[Approved store]
  REVIEW -->|reject + note| REJECTED[Rejected store]
  APPROVED --> QUIZ[Available in quizzes]
  REJECTED --> CLEAR[Clear rejected]
  DRAFTS --> VERIFIED[Verified bank untouched]
```

### 12. Progress and export

- Progress page requests `GET_PROGRESS`; statistics, topic performance, recommendations
  and achievements are derived in the host.
- Export writes JSON via a native dialog; import validates and normalises.
- Reset clears all local learning data.

### 13. Navigation summary

```mermaid
flowchart LR
  ONB[Onboarding] --> DASH
  DASH[Dashboard] --> LIB[Library]
  DASH --> PG[Playground]
  DASH --> PR[Practice]
  DASH --> AI[AI Assistant]
  DASH --> PROG[Progress]
  LIB --> DET[Detail] --> VIS[Visualizer]
  DET --> AN[Analyzer]
  DET --> PERF[Performance]
  DET --> CMP[Comparison]
  DET --> PG
  PR --> QUIZ[Quiz]
  PR --> CHAL[Challenges]
  PR --> PRAC[Practicals]
  PR --> PROG
```

### 14. Flow-level edge cases

| Flow | Edge case | Behaviour |
|---|---|---|
| First run | Webview starts slowly | Deep links queued until ready |
| Onboarding deep link | `OPEN_VIEW` excludes onboarding | Link dropped (known issue) |
| Library | Empty category | Empty list, no fabricated content |
| Visualiser | Input too large | Generator validation error |
| Playground | No GCC | Compiler status + diagnostic |
| Debug | No GDB | Error, clean teardown |
| Quiz | No active attempt | `GET_ACTIVE_QUIZ` returns nothing |
| Challenge | Compile failure | `compile-error` with diagnostics |
| AI | No key for external provider | `not-configured` with guidance |
| AI | Context too large | Truncation reported |
| Progress | Corrupt state | Defaults; no crash |

## Code References

- Routes: `src/webview/App.tsx`.
- Commands/deep links: `src/extension/commands/index.ts`.
- Playground flow: `src/extension/playground/message-handler.ts`,
  `src/core/execution/ExecutionService.ts`.
- Practice flow: `src/extension/practice/message-handler.ts`,
  `src/core/practice/PracticeService.ts`.
- AI flow: `src/extension/ai/message-handler.ts`, `src/core/ai/AIService.ts`.

## Related Files

- `documents/17-Business-Flows.md`
- `documents/18-Data-Flows.md`
- `documents/13-API-Documentation.md`
- `documents/40-Manual-Test-Cases.md`

## Dependencies

VS Code commands/webview APIs, local GCC/GDB for the corresponding flows, optional AI
provider credentials.

## Recommendations

1. Add `onboarding` to the deep-link allow-list.
2. Add a first-run toolchain check with install guidance.
3. Add explicit empty states for detail pages reached without a selection.
4. Record the onboarding completion state so it is not shown repeatedly.

## Future Improvements

- Resume-where-you-left-off across sessions.
- Guided tours per module.
- Keyboard-only navigation paths with documented shortcuts.

## See also

- [16-User-Flows.md](./16-User-Flows.md)
- [17-Business-Flows.md](./17-Business-Flows.md)
- [18-Data-Flows.md](./18-Data-Flows.md)
