# 31 — Scalability

## Purpose

Assess how the system behaves as data, content, users and platform scope grow, and
identify the changes required at each level. "Scale" here means local workload and
content growth, not multi-tenant server scale.

## Overview

The architecture is intentionally single-user and local. It scales well in user count
(each install is independent) but has bounded local capacity in state size, trace size,
content size and host responsiveness.

## Detailed sections

### 1. Scaling dimensions

| Dimension | Current | Bound | Bottleneck |
|---|---|---|---|
| Users | Unbounded (per-install) | Marketplace limits only | Support capacity |
| Algorithms | 7 | Generator/counter/code per algorithm | Manual implementation |
| Questions | 79 | Bundle size, UI lists | Static bundle |
| Challenges | 23 | Bundle size, hidden test security | Static bundle |
| Practicals/viva | 10/27 | Bundle size | Static bundle |
| Learning records | Tens–hundreds | `globalState` size | JSON serialisation |
| Trace steps | Input-dependent | Renderer memory/DOM | UI thread |
| Program output | 256 KiB default | 4 MiB | Memory |
| Concurrent panels | 1 | Singleton design | UX decision |
| AI corpus | Hundreds of docs | Linear retrieval | O(n) scan |

### 2. User scaling

Because there is no backend:

- Adding users adds no infrastructure load.
- Each user's data is isolated in their VS Code profile.
- Distribution scales through the Marketplace.
- The only shared resource is the publisher account and support channel.

This is the product's strongest scalability property.

### 3. Content scaling

Content is compiled into the bundle as TypeScript modules. Adding content:

1. Increases bundle size and activation parse time (though content is lazily evaluated
   per module import).
2. Requires a release to update.
3. Increases AI retrieval corpus linearly.

Practical ceiling: thousands of questions would still fit, but UI lists would need
virtualisation and retrieval would need an index.

**Recommendation:** split content into modules per category and lazy-load; or move to
JSON assets loaded on demand (trade-off: type safety).

### 4. State scaling

`LearningData` grows with attempts and submissions:

| Collection | Growth | Mitigation |
|---|---|---|
| `quizAttempts` | Every quiz | Cap/archive |
| `submissions` | Every challenge attempt | Cap/archive |
| `assessments` | Every assessment | Cap/archive |
| `practicalSessions` | Every practical | Cap/archive |
| `mockExams` | Every mock | Cap |
| `wrongAnswers`/`correctAnswers` | Per question | Bounded by bank |
| `topicProgress` | Per topic | Bounded |
| `bookmarks` | User-driven | Small |
| `testCases` | Per program | User-driven |

`globalState` is not designed for megabytes. A cap (e.g., last 500 attempts) or an
archive/export flow is recommended.

### 5. Trace and benchmark scaling

| Input size | Bubble sort steps | Practical limit |
|---:|---:|---|
| 10 | ~100 | Fine |
| 100 | ~10,000 | Windowed timeline helps |
| 1,000 | ~1,000,000 | Not viable on the UI thread |

Benchmark limits already cap quadratic sorts at 1,000. Visualisation input validation
also constrains size, but the exact maximum is generator-specific.

**Scaling options:**

1. Web Worker for generation.
2. Step sampling/aggregation for display.
3. Virtualised timeline.
4. Streaming generation with backpressure.

### 6. Execution scaling

- One compile/run at a time per user action; no queue.
- Synchronous compile limits parallelism.
- Output caps bound memory.
- Process-tree kill bounds runaway CPU (after timeout).
- Challenge evaluation runs multiple test cases sequentially.

For 23 challenges with a handful of tests each, this is fine. A large judge workload
would need a queue and sandbox.

### 7. AI scaling

| Factor | Current behaviour | Scaling limit |
|---|---|---|
| Corpus size | Linear keyword + embedding scan | Thousands of docs → slow |
| Conversation length | Last 12 messages | Fine |
| Context size | 12k chars | Provider limits |
| Streaming | Per-request | Fine |
| Providers | 4 | Registry supports more |
| Concurrent requests | Per user, abortable | Fine |

An inverted index or vector store would be needed for a large corpus.

### 8. Platform scaling

| Platform | Status | Scaling concern |
|---|---|---|
| Windows | Supported paths, taskkill | Path variance |
| Linux | Supported | GCC availability |
| macOS | Supported code paths | GDB often unavailable |
| Remote SSH / Codespaces | Not explicitly handled | Local toolchain may be remote; FS paths differ |
| Web (vscode.dev) | Not supported | Node/process unavailable |

The extension assumes a desktop extension host with Node. It will not function in a
pure web extension host.

### 9. Multi-workspace scaling

- Program storage uses the first workspace folder.
- Workspace state is per-folder, so test cases differ by folder.
- Global learning data is shared across workspaces.

Multi-root workspaces are not explicitly modelled; this is a functional limitation
rather than a performance one.

### 10. Scaling roadmap

```mermaid
flowchart LR
  N[Now: single user, static content] --> A[Stage 1: async compile + worker]
  A --> B[Stage 2: content lazy-loading + index]
  B --> C[Stage 3: state archival + import/export]
  C --> D[Stage 4: optional sandboxed judge]
  D --> E[Stage 5: classroom packs / sync]
```

### 11. Capacity recommendations

| Area | Recommendation | Trigger |
|---|---|---|
| Content | Lazy-load by category | > 200 questions |
| State | Cap attempts, archive older | > 500 records |
| Traces | Worker + sampling | > 10k steps |
| Retrieval | Inverted index | > 1k documents |
| Compile | Async | Any responsiveness complaint |
| Panels | Multi-panel | User request |
| Platforms | Remote/web matrix | Adoption signal |

## Code References

| Concern | File |
|---|---|
| Static content | `src/core/questions/*`, `challenges/challenges.ts`, `practicals/practicals.ts` |
| State shape | `src/core/practice/types.ts` |
| Store | `src/core/storage/LearningDataStore.ts` |
| Trace limits | generators + `DEFAULT_VISUALIZATION_CONFIG.maxInputSize` |
| Benchmark limits | `BenchmarkConfig.ts` |
| Compile | `GCCCompiler.ts` |
| Retrieval | `AIRetrievalService.ts`, `AIEmbeddingIndex.ts` |
| Panel | `extension/commands/index.ts` |

## Related Files

- `documents/30-Performance.md`
- `documents/12-Database-Design.md`
- `documents/45-Future-Features.md`

## Dependencies

VS Code state limits, browser memory, Node process limits.

## Recommendations

1. Add state caps and archival.
2. Lazy-load content modules.
3. Worker-offload trace generation.
4. Async compilation.
5. Document desktop-only support.

## Future Improvements

- Indexed retrieval.
- Optional cloud sync for progress.
- Remote/container execution backend for classroom scale.

## See also

- [30-Performance.md](./30-Performance.md)
- [12-Database-Design.md](./12-Database-Design.md)
- [44-Improvement-Roadmap.md](./44-Improvement-Roadmap.md)
