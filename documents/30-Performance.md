# 30 — Performance

## Purpose

To document performance characteristics, benchmarks and optimizations implemented
in the repository.

## Overview

Performance-relevant design exists in the complexity/performance lab, the visualizer
timeline and the AI context assembly.

## Detailed Sections

### 30.1 Performance lab design

- `BenchmarkRunner` performs warm-up runs plus repeated timed trials on the identical dataset.
- Output validation before accepting timings; cancellation; timeouts; per-algorithm input limits.

### 30.2 Measurement honesty

- Benchmark timings describe the **instrumented TypeScript execution inside the
  extension host/renderer** — never native C compiler output.
- Operation counts are counted, never estimated from Big-O.

### 30.3 Visualizer rendering

- Phase 8 performance fix: step timeline renders a windowed slice of the trace
  (30 steps) for large executions, with range caption.

### 30.4 AI context performance

- Context budgets: `maxContextMessages` (default 12), `maxContextCharacters` (default 12000).
- Context truncation is reported when the budget is exceeded.

## Code References

- `src/core/complexity/benchmarking/BenchmarkRunner.ts`, `src/core/visualization/**`,
  `src/webview/pages/PerformanceLabPage.tsx`.

## Related Files

- [30-Performance.md](./30-Performance.md) (this file), [31-Scalability.md](./31-Scalability.md).

## Dependencies

- Benchmark engine, React rendering.

## Recommendations

- Add frame-rate instrumentation for visualizer rendering.

## Future Improvements

- Native C execution timing capture via compiler timing hooks.

---

**Evidence used:** `src/core/complexity/benchmarking/BenchmarkRunner.ts`,
`src/webview/pages/PerformanceLabPage.tsx`.

**Unable to determine from repository:** formal performance baselines or load tests.
