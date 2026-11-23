# 30 — Performance

## Purpose

Describe the performance characteristics, implemented optimisations, bottlenecks and
measurement approach. Claims are limited to what the code and reports show; no benchmark
of the extension itself is recorded in the repository beyond complexity-engine
benchmarks.

## Overview

Performance-sensitive areas:

1. Webview rendering, especially long traces and charts.
2. Trace generation for large inputs.
3. Instrumented counting and benchmarking loops.
4. Synchronous GCC compilation in the host.
5. Execution streaming and output caps.
6. AI streaming and retrieval.

## Detailed sections

### 1. Implemented optimisations

| Optimisation | Location | Effect |
|---|---|---|
| Step timeline windowing (30 steps) | `StepTimeline.tsx` | Bounds DOM nodes for large traces |
| Timer cleanup in playback | `useVisualization` | Prevents interval leaks |
| Event-loop yielding between benchmark trials | `BenchmarkRunner` | Keeps UI responsive/cancellable |
| Output byte caps | `ProcessManager` | Prevents memory exhaustion |
| Per-algorithm input limits | `BenchmarkConfig.ts` | Avoids pathological runs |
| Benchmark warm-up + trials | `BenchmarkConfig.ts` | Reduces JIT noise |
| Lazy toolchain detection | Playground service | Avoids activation cost |
| Single panel reuse | `openDashboard` | Avoids duplicate webviews |
| Minified production bundles | `esbuild.js` | Smaller load |

### 2. Trace generation

Complexity depends on algorithm and input size. Generators record every step, so step
count grows with operations (e.g., O(n²) for bubble sort).

| Algorithm | Typical steps | Risk at large n |
|---|---|---|
| Bubble/Selection/Insertion | O(n²) | High DOM/memory |
| Merge/Quick | O(n log n) | Moderate |
| Linear/Binary search | O(n)/O(log n) | Low |

Mitigations: input validation limits, timeline windowing. **No Web Worker** is used, so
generation runs on the UI thread; very large inputs can block rendering.

### 3. Rendering

| Area | Cost | Mitigation |
|---|---|---|
| Array bars (SVG) | One node per element | Input size limits |
| Step timeline | One row per visible step | 30-step window |
| Explanation/variables | Small | — |
| Charts | SVG paths per data point | Input presets |
| Question lists | Map over 79 items | Acceptable |
| Challenge list | 23 items | Acceptable |
| Markdown | Custom parser | — |

No virtualisation library or memoisation is used. At current content sizes this is
adequate; growth would require `React.memo`, `useMemo` and list virtualisation.

### 4. Host blocking

`GCCCompiler.compile` uses `spawnSync` with a 60 s timeout. While compiling, the
extension host cannot service other messages. Typical compiles are short, but a large
translation unit or slow disk can stall the UI.

Recommendation: move compilation to `spawn` + promise, matching execution.

### 5. Execution performance

| Aspect | Behaviour |
|---|---|
| Startup | `spawn` with sanitised env |
| Streaming | stdout/stderr captured incrementally |
| Caps | 256 KiB default; truncation flag |
| Timeout | 5 s default; kill tree |
| Cancellation | 50 ms poll on abort flag |
| Cleanup | temp dirs removed best-effort |

`spawnSync` is also used for `gcc --version` and process-tree kill; both are short.

### 6. Benchmark methodology

From `BenchmarkConfig.ts` and `BenchmarkRunner`:

- Warm-up runs: 2 (default).
- Trials: 5 (default).
- Identical dataset per trial.
- Timeout: 30 s per run.
- Input presets: 10, 50, 100, 500, 1,000, 5,000.
- Per-algorithm maxima: 1,000 for quadratic sorts; 10,000 for merge/quick; 100,000 for
  searches.

**Important:** timings measure instrumented TypeScript execution in the renderer, not
native C. Operation counts are instrumented, not derived from Big-O.

### 7. AI performance

| Aspect | Behaviour |
|---|---|
| Streaming | SSE (OpenAI/Gemini) or NDJSON (local LLM) |
| Cancellation | `AbortController` per request |
| Retrieval | Keyword + hashed embedding index, linear scan |
| Context budget | `maxContextCharacters` (12,000 default) |
| Conversation window | `maxContextMessages` (12 default) |
| Timeout | 60 s default |
| Local provider | In-process, no network |

Retrieval is O(corpus size) per query. The corpus is small (hundreds of documents), so
this is acceptable; it would not scale to large document sets without an index structure.

### 8. Startup and activation

`activate()` only registers commands and a tree provider. It does not:

- Detect GCC.
- Read learning data.
- Build the webview.

The webview bundle loads on first panel open. Registry data is static and imported
directly. This is a good activation profile.

### 9. Bundle and package size

| Artefact | Size |
|---|---|
| VSIX (`0.6.4`) | ~297 KB, 33 files (reported) |
| Extension bundle | not separately recorded |
| Webview bundle | not separately recorded |

Unused dependencies are excluded by bundling (only imported code is bundled), but they
still affect install footprint and audit surface.

### 10. Performance risks

| Risk | Area | Severity |
|---|---|---|
| Host stall during compile | Playground/challenges | Medium |
| UI stall on huge traces | Visualiser | Medium |
| O(n²) benchmark presets | Performance lab | Low (limits exist) |
| Chart re-render on every state change | Complexity pages | Low |
| Retrieval linear scan | AI | Low at current corpus |
| No coverage of large-workspace state | Persistence | Low |

### 11. How to measure

The repository does not include extension-level benchmarks. Suggested approach:

1. Use VS Code's Extension Host profiler for activation and compile stalls.
2. Add `performance.now()` instrumentation around `generateTrace`, benchmark trials and
   render commits (development only).
3. Use the existing benchmark report export for algorithmic measurements.
4. Measure VSIX size and bundle size in CI.

Do not compare instrumented TypeScript timings to native C performance.

### 12. Recommendations

1. Make compilation asynchronous.
2. Add trace-size guards and a progress indicator.
3. Memoise expensive charts and lists.
4. Add a development performance panel.
5. Record bundle sizes in CI.
6. Consider a Web Worker for trace generation and benchmarking.

## Code References

| Concern | File |
|---|---|
| Timeline window | `src/webview/components/visualization/StepTimeline.tsx` |
| Playback timers | `src/webview/hooks/useVisualization.ts` |
| Benchmarks | `src/core/complexity/benchmarking/*` |
| Input limits | `src/core/complexity/benchmarking/BenchmarkConfig.ts` |
| Compilation | `src/core/compiler/GCCCompiler.ts` |
| Execution caps | `src/core/execution/ExecutionConfig.ts`, `ProcessManager.ts` |
| AI streaming | `src/core/ai/providers/streamUtils.ts` |
| Bundle config | `esbuild.js` |

## Related Files

- `documents/31-Scalability.md`
- `documents/36-Observability.md`
- `documents/42-Technical-Debt.md`
- `docs/PHASE8_REPORT.md`

## Dependencies

Browser rendering, Node child processes, VS Code host scheduling.

## Recommendations

See section 12. Prioritise asynchronous compilation and trace guards.

## Future Improvements

- Worker offloading.
- Virtualised lists.
- Incremental rendering of traces.
- C-based execution for native timings (separate from instrumented counts).

## See also

- [30-Performance.md](./30-Performance.md)
- [31-Scalability.md](./31-Scalability.md)
