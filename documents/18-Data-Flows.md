# 18 — Data Flows

## Purpose

To describe how data moves through the system in key scenarios.

## Overview

Data flows cover: algorithm content retrieval, visualization trace generation,
complexity measurement, execution results, practice scoring, AI context/response.

## Detailed Sections

### 18.1 Algorithm content flow

Webview `GET_ALGORITHMS` → host registry → `ALGORITHMS_DATA` → webview rendering.

### 18.2 Visualization trace flow

`useVisualization` → `VisualizationEngine.generateTrace` → deterministic generator
→ `AlgorithmTrace`/`ExecutionStep[]` → playback events → component updates.

### 18.3 Execution result flow

Webview `COMPILE_PROGRAM`/`RUN_PROGRAM` → host compiler + process manager →
`COMPILE_RESULT`/`EXECUTION_RESULT` → console UI → optional AI context attach.

### 18.4 Practice/progress flow

Quiz answers → host scoring → progress store → dashboard recomputation.

```mermaid
flowchart TD
    UI["Webview UI"] --> MSG["PostMessage"]
    MSG --> HOST["Extension Host"]
    HOST --> CORE["Core"]
    CORE --> STORE["Storage"]
```

## Code References

- `src/webview/hooks/useVisualization.ts`, `src/core/visualization/engine/**`,
  `src/core/execution/**`, `src/core/storage/**`.

## Related Files

- [12-Database-Design.md](./12-Database-Design.md), [16-User-Flows.md](./16-User-Flows.md).

## Dependencies

- Message protocol, storage.

## Recommendations

- Add sequence diagrams for each flow.

## Future Improvements

- Event sourcing for progress.

---

**Evidence used:** `src/webview/hooks/*`, `src/core/visualization/**`,
`src/core/execution/**`, `src/core/storage/**`.

**Unable to determine from repository:** batch/streaming data flows beyond above.
