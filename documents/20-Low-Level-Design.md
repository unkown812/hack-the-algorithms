# 20 — Low-Level Design

## Purpose

To describe low-level component and class design.

## Overview

Low-level design focuses on classes, methods, protocols and state machines within
modules.

## Detailed Sections

### 20.1 Key classes

| Class / module | Responsibility |
|---|---|
| `VisualizationEngine` | Trace generation |
| `ExecutionController`, `StepManager`, `PlaybackController` | Playback state machine |
| `AIService` / `AIProvider` | Provider-agnostic completion |
| `AIContextBuilder` | Context assembly + privacy filter |
| `BenchmarkRunner` | Trials, validation, cancellation |
| `GDBAdapter` | Debugger machine interface |

### 20.2 State machines

- Playback: idle → running → paused → completed (events `PLAYBACK_*`, `STEP_CHANGED`).
- Debugger: running ↔ stopped states via `DEBUG_STATE_CHANGED`.
- Quiz: not started → in progress → submitted.

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Running
    Running --> Paused
    Paused --> Completed
```

## Code References

- `src/core/visualization/engine/*`, `src/core/ai/AIService.ts`,
  `src/core/debugging/GDBAdapter.ts`.

## Related Files

- [07-Software-Architecture.md](./07-Software-Architecture.md),
  [21-High-Level-Design.md](./21-High-Level-Design.md).

## Dependencies

- Core modules.

## Recommendations

- Document state transitions in code.

## Future Improvements

- Formal state machine library adoption.

---

**Evidence used:** `src/core/visualization/engine/*`, `src/core/ai/AIService.ts`.
