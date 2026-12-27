# 16 — User Flows

## Purpose

To describe the primary user journeys end to end.

## Overview

User journeys are implemented across the dashboard, library, visualizer, playground,
practice, AI and onboarding views.

## Detailed Sections

### 16.1 First-run onboarding flow

1. User runs `Hack the Algorithm: Onboarding` or uses dashboard quick action.
2. Seven-module learning path (`OnboardingStepId`) is presented.
3. Navigation via `onNavigate` to module-specific pages (library/visualizer/playground/practice/AI/progress).

### 16.2 Algorithm learning flow (core loop)

1. Dashboard → select algorithm category → open algorithm detail.
2. Detail → "Visualize Algorithm" → visualizer with input config.
3. Playback: play/pause/next/prev/restart/jump; speed 0.25x–4x.
4. Variable inspector, complexity indicator, pseudocode sync, execution explanation.

### 16.3 Complexity analysis flow

1. Detail → "Analyze Complexity" / "Performance Lab" / "Compare".
2. Instrumented counting engine (mirrors C implementations statement for statement).
3. Benchmark with warm-up/repeated trials/validation/cancellation/timeouts.
4. Reports export (Markdown/CSV/JSON) via host save dialog.

### 16.4 C playground flow

1. Write C (templates, starter templates).
2. Configure compiler options (C99/C11/C17, -O0/-O1/-O2, warnings, debug).
3. Compile → diagnostics explained with source line + suggestion.
4. Run (stdin/stdout/stderr, caps, timeout, cancellation) → console.
5. Debug via GDB machine interface; breakpoints from gutter; variables; call stack.
6. Run tests with comparison modes (exact / whitespace-normalized / numeric tolerance).

### 16.5 Practice flow

1. Practice Centre overview → question/quiz/challenge/practical/viva.
2. Quiz modes: learning (immediate feedback), test (no feedback), revision (retry wrong).
3. Timed quizzes with navigator + countdown; resume unfinished.
4. Coding challenges: submit C → compile → run hidden tests → accept iff all pass.

### 16.6 AI assistant flow

1. Open assistant (`hack-the-algorithm.openAIAssistant`).
2. `GET_AI_STATUS` → provider info, config validation issues.
3. Attach context explicitly (consent-gated for external providers).
4. `ASK_ASSISTANT` → context builder (budget + privacy filter) → provider → validator → answer.
5. Streaming via `AI_RESPONSE_STARTED`/`AI_CHUNK`; stop via `CANCEL_AI_REQUEST`.

```mermaid
journey
    title Algorithm learning journey
    sections
        Learning:
            - find: start
            - visualize: start
            - implement: start
            - practice: start
```

## Code References

- `src/webview/App.tsx`, `src/webview/pages/*`, `src/extension/ai/message-handler.ts`.

## Related Files

- [16-User-Flows.md](./16-User-Flows.md) (this file), [17-Business-Flows.md](./17-Business-Flows.md), [18-Data-Flows.md](./18-Data-Flows.md).

## Dependencies

- Core services, message protocols.

## Recommendations

- Document flows in Mermaid sequence diagrams per phase.

## Future Improvements

- Error-path flows (toolchain missing, provider down) documentation.

---

**Evidence used:** `src/webview/App.tsx`, `src/extension/ai/message-handler.ts`,
`src/core/practice/**`, `CHANGELOG.md`.

**Unable to determine from repository:** explicit failure-flow catalogues per page.
