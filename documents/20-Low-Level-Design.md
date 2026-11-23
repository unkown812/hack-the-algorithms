# 20 — Low-Level Design

## Purpose

Describe the internal mechanics of the most important modules: data structures,
algorithms, invariants, state machines and edge-case handling. This is the document an
engineer reads before modifying execution, counting, quiz scoring or AI grounding.

## Overview

The low-level design concentrates in five areas:

1. Trace generation and playback.
2. Instrumented operation counting.
3. Compilation, execution and process control.
4. Quiz/challenge evaluation.
5. AI retrieval, context building and validation.

Each area is deterministic and testable; the classes below are the seams.

## Detailed sections

### 1. Trace generation and playback

**Types** (`src/core/visualization/types/VisualizationState.ts`):

- `VisualStateType`: default, active, comparing, selected, swapping, updated, sorted,
  found, eliminated.
- `ExecutionStep`: `id`, `description`, `operation`, `lineNumber?`, `currentState`,
  highlight arrays, `variables`, `explanation`, `complexity` counters.
- `AlgorithmTrace`: algorithm metadata, input, `steps[]`, initial/final state, totals,
  status.

**Engine contract:**

```ts
generate(input, config): AlgorithmTrace          // deterministic
validateInput(input): { valid, error? }
getDefaultInput(): unknown
getPseudocode(): string[]
```

**Invariants:**

- Step ids are sequential and unique within a trace.
- `steps.length >= 1` for valid input.
- Totals equal the final counters in the last step.
- The final array satisfies the algorithm's postcondition (sorted/found/as expected).

**Playback** (`useVisualization`):

| Function | Semantics |
|---|---|
| `play` | Set playing; interval advances |
| `pause` | Stop interval, keep index |
| `nextStep` | Pause, `min(i+1, n-1)` |
| `previousStep` | Pause, `max(i-1, 0)` |
| `restart` | Pause, index 0 |
| `jumpToStep(i)` | Pause, clamp |
| `setSpeed(s)` | Interval = `max(100, floor(1000/s))` |

Interval cleanup is returned from the effect. `StepTimeline` windows 30 steps.

### 2. Instrumented counting

**Conventions** (`CountingConventions.ts`) define, per algorithm, which counters are
relevant and exactly what each counts. Global rules:

| Counter | Definition |
|---|---|
| `comparisons` | Data-element comparisons; not loop bounds |
| `arrayAccesses` | Each array read, including auxiliary arrays |
| `arrayWrites` | Each array write |
| `swaps` | One exchange of two elements |
| `assignments` | Explicit scalar assignments; loop counters excluded |
| `loopIterations` | Loop body executions |
| `recursiveCalls` | Call-tree invocations including root |
| `functionCalls` | Helper invocations (merge/partition) |
| `arithmeticOperations` | Documented arithmetic (e.g., mid) |
| `allocations` / `deallocations` | Auxiliary structures |
| `peakMemoryBytes`, `recursionDepth` | Space measurements |

**Algorithm specifics (examples):**

- Bubble: comparisons = each `arr[j] > arr[j+1]`; swap = 2 writes + 1 temp assignment.
- Selection: swap skipped when `minIndex === i`.
- Insertion: `swaps` always 0; shifts are writes.
- Merge: recursive calls = `2n-1`; merge calls = `n-1`; two temp arrays per merge.
- Quick: final pivot exchange counted; no auxiliary allocation.
- Binary search: 1 comparison on success, 2 on failure per probe.
- Linear search: one comparison/read per examined element; assignments 0.

Counters that do not apply remain 0 and are rendered as *n/a* by the UI, not as zero
activity.

### 3. Compilation and execution

#### GCC argument construction

```
buildCompilerArgs(config):
  [-std=<standard>, -<optimization>, -Wall, (-Wextra)?, (-g)?, ...extraArgs]
compile:
  args = buildCompilerArgs + ['-o', binaryPath, sourcePath]
  spawnSync(executable, args, { shell:false, timeout:60000, cwd:tempDir })
```

`validateExtraArgs` rejects dangerous flags and metacharacters before invocation.

#### Outcome mapping

| Condition | CompileOutcome |
|---|---|
| Compiler unavailable | `success=false`, diagnostic `diag-no-compiler` |
| Exit ≠ 0 | `success=false`, parsed diagnostics |
| No diagnostics but failure | synthetic `diag-compile-failed` |
| Exit 0, binary exists | `success=true`, `binaryPath` |

#### Execution state machine

```mermaid
stateDiagram-v2
  [*] --> Spawned: spawn(shell:false)
  Spawned --> Running: stdin written & closed
  Running --> Success: close(exit 0)
  Running --> RuntimeError: close(exit != 0)
  Running --> Timeout: timer fires → kill tree
  Running --> Cancelled: signal.aborted → kill tree
  Timeout --> [*]
  Cancelled --> [*]
  Success --> [*]
  RuntimeError --> [*]
```

Output is accumulated per stream with a byte cap; overflow truncates and sets
`truncated=true`. `finish` clears the timer and poll interval exactly once (`settled`
guard).

#### GDB/MI client

- Spawns `gdb --interpreter=mi2 --quiet --nx <binary>`.
- Parses MI records: `^` result, `*`/`=` notify, `+` status, `~`/`@` stream.
- `send()` queues a resolver, writes a command, rejects after 15 s.
- Result class `error` rejects with the MI `msg`.
- `stop()` writes `-gdb-exit`, waits up to 2 s, then SIGKILL.

**Invariants:** pending resolvers are always flushed on close; no debugging data is
synthesised.

### 4. Quiz and challenge evaluation

#### Answer evaluation

`evaluateAnswer(question, answer)` supports eight question types. Correctness is exact
after normalisation appropriate to the type; multiple-select requires set equality.
Explanations are returned with the judgement.

#### Scoring

`QuizScoringService` defines the policy; negative marking defaults to 0. Submission
computes:

```
correctCount, incorrectCount, unansweredCount
score = correct*marksPerQuestion - incorrect*negativeMarking
maxScore = questionCount*marksPerQuestion
accuracy = correct / (correct + incorrect + unanswered)
topicBreakdown derived per question.topic
```

#### Challenge acceptance

```mermaid
flowchart TD
  S[Submit C source] --> C[Compile once]
  C -->|fail| CE[compile-error + diagnostics]
  C -->|ok| R[Run each case]
  R --> CMP[OutputComparator]
  CMP -->|all pass| ACC[accepted]
  CMP -->|some fail| PART[wrong-answer / partial]
  R -->|timeout| TLE[time-limit-exceeded]
  R -->|crash| RE[runtime-error]
```

Comparison modes: `exact`, `normalized` (whitespace), `numeric` (tolerance). Hidden
cases are executed but never returned with inputs; results may include pass/fail and
actual output per the type definition.

### 5. AI grounding pipeline

```mermaid
flowchart TB
  Q[Question] --> RET[Retrieval]
  RET --> KW[Keyword score]
  RET --> EMB[Embedding score]
  KW --> HYB[Hybrid rank]
  EMB --> HYB
  HYB --> CTX[Context builder]
  SEL[User selection] --> CTX
  CTX --> BUDGET[Budget + consent filter]
  BUDGET --> PROMPT[System prompt + messages + docs]
  PROMPT --> PROV[Provider send/stream]
  PROV --> VAL[Response validator]
  VAL --> OUT[Answer + sources + warnings]
```

- **Embedding index:** hashed word and character-trigram vectors with IDF weighting;
  exact matches always win.
- **Context builder:** merges selected items and retrieved documents, respects
  `maxContextCharacters`, reports `truncated`.
- **Validator:** scans for fabricated compilation/execution/measurement claims and
  annotates or flags them.
- **Conversation manager:** keeps ordered messages, supports regenerate by removing the
  last assistant message.

### 6. Persistence normalisation

`normalizeLearningData(value)`:

- Non-object → defaults.
- Arrays: keep only arrays; otherwise `[]`.
- Records: keep plain objects; otherwise `{}`.
- Statistics: shallow merge over defaults; `activityByDay` coerced to record.
- `activeQuiz`: kept only if object.
- Version: preserved numeric, else default.

This is intentionally lossy for malformed data and never throws.

### 7. Input validation

| Domain | Validation |
|---|---|
| Visualization | Generator-specific: non-empty array, numeric, size limit |
| Executions | timeout clamp 250–60,000 ms; output clamp 1 KiB–4 MiB |
| Compiler args | forbidden pattern rejection |
| AI config | temperature 0–2, maxTokens ≥ 64, timeout 1–300 s, context limits |
| Quiz config | question count clamped by bank availability |
| File ids | sanitised to `[A-Za-z0-9._-]` |

### 8. Edge cases worth testing

1. Empty algorithm input → validation error, no trace.
2. All-equal array → algorithms must still terminate; counts differ from sorted input.
3. Already-sorted input → best-case counts for insertion/bubble.
4. Binary search absent key → 2 comparisons per probe.
5. Compiler present but broken → smoke test fails, feature reports unavailable.
6. Program writes more than the cap → truncation flag, no memory blow-up.
7. Program ignores stdin → stdin write error ignored.
8. Program spawns children → process group kill.
9. GDB exits mid-command → pending promise rejects.
10. Corrupt `learningData` → defaults, no throw.
11. AI returns empty content → `empty-response`.
12. AI returns fabricated "I ran it" → validator warning.

## Code References

| Area | Files |
|---|---|
| Trace types | `src/core/visualization/types/VisualizationState.ts` |
| Engine | `src/core/visualization/engine/VisualizationEngine.ts` |
| Playback | `src/webview/hooks/useVisualization.ts` |
| Counting | `src/core/complexity/counters/**`, `CountingConventions.ts` |
| Compiler | `src/core/compiler/GCCCompiler.ts`, `CompilerDiagnostics.ts` |
| Execution | `src/core/execution/ProcessManager.ts`, `ExecutionService.ts` |
| Debugger | `src/core/debugging/GDBAdapter.ts` |
| Scoring | `src/core/quizzes/QuizEngine.ts`, `QuizScoringService.ts` |
| Challenges | `src/core/challenges/ChallengeEvaluator.ts`, `core/testing/OutputComparator.ts` |
| AI | `src/core/ai/AIRetrievalService.ts`, `AIEmbeddingIndex.ts`, `AIContextBuilder.ts`, `AIResponseValidator.ts` |
| Storage | `src/core/storage/LearningDataStore.ts` |

## Related Files

- `documents/19-System-Design.md`
- `documents/21-High-Level-Design.md`
- `documents/23-Module-Documentation.md`
- `documents/39-Testing-Strategy.md`

## Dependencies

Node `child_process`, `fs`, `os`, `path`; VS Code APIs at the adapter layer; no
algorithmic third-party libraries.

## Recommendations

1. Add property-based tests for trace determinism and scoring invariants.
2. Extract counting conventions into test fixtures to prevent drift from C code.
3. Add fuzz tests for MI parsing and diagnostic parsing.
4. Document exact payload types for challenge test results.
5. Add a cancellation test for in-flight AI streams.

## Future Improvements

- Instrument the real C execution for counters rather than mirroring.
- Move trace generation to a worker.
- Make scoring policy configurable per quiz preset.

## See also

- [21-High-Level-Design.md](./21-High-Level-Design.md)
- [30-Performance.md](./30-Performance.md)
- [39-Testing-Strategy.md](./39-Testing-Strategy.md)
