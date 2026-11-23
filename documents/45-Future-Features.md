# 45 — Future Features

## Purpose

Identify candidate features that fit the existing architecture, with the code seam they
would use, the value they add and the risks they carry. This is a menu, not a
commitment.

## Overview

The codebase has clear extension seams:

| Seam | Current | Enables |
|---|---|---|
| `TraceGenerator` registry | 7 algorithms | More visualisations |
| Counting conventions | 7 algorithms | More instrumented analyses |
| `AIProvider` registry | 4 providers | More AI backends |
| `LanguageAdapter` (implicit) | C only | Multi-language execution |
| Message namespaces | 3 | New feature protocols |
| `View` union | 15 routes | New pages |
| `ProgramStorage` port | VS Code impl | Alternative storage |
| `LearningData` | local state | Sync/export/classroom |

## Detailed sections

### 1. High-value, low-risk

| Feature | Value | Seam | Effort | Risks |
|---|---|---|---|---|
| Onboarding completion memory | Avoid repeating tour | `LearningData` | S | None |
| Diagnostics command | Support | host services | S | Redaction |
| Keyboard shortcuts for playback | Accessibility | webview | S | Conflicts |
| "Copy answer" for reports | Study notes | AI/report UI | S | None |
| Algorithm comparison table page | Revision | registry | S | None |
| Search across questions/challenges | Usability | registries | S–M | Indexing |
| Dark/light screenshot regression | Quality | CI | M | Flakiness |

### 2. Algorithm and content expansion

| Feature | Value | Seam | Effort |
|---|---|---|---|
| Graph visualisations (BFS, DFS, Dijkstra) | Covers declared categories | `TraceGenerator` + graph state types | L |
| DP visualisations (knapsack, LCS) | High curricular value | matrix state already defined | L |
| Greedy (activity selection, Kruskal) | Practical alignment | generator + counters | L |
| Backtracking (N-Queens) | Visual tree/board | new state renderer | L |
| String matching (Rabin–Karp) | Practical alignment | generator | M |
| More questions/challenges | Content depth | content modules | M |
| Auto-generated question index | Discoverability | build script | S |

Note: `VisualizationState` already supports `graph`, `matrix`, `tree`, so the data model
is ready; renderers are the main work.

### 3. Language support

| Feature | Value | Seam | Effort |
|---|---|---|---|
| C++ adapter | Common DAA language | compiler/execution abstraction | L |
| Python adapter | Accessibility | interpreter detection | L |
| Java adapter | Curricula | JDK detection | L |
| Language selector in playground | UX | `CompilerConfiguration` | M |

Requirements: a `LanguageAdapter` interface (detect, compile, run, debug), per-language
diagnostics, templates and challenge evaluation. Current `ExecutionConfig.language` is
fixed to `c`.

### 4. Execution safety and scale

| Feature | Value | Seam | Effort |
|---|---|---|---|
| Container/WASM sandbox | Safe untrusted execution | `ProcessManager` alternative | XL |
| Async compilation | Responsiveness | `GCCCompiler` | M |
| Web Worker traces/benchmarks | UI responsiveness | webview | L |
| Multi-panel support | Side-by-side learning | panel registry | M |
| Remote/SSH awareness | Codespaces | path/toolchain logic | M |

### 5. Assessment features

| Feature | Value | Seam | Effort |
|---|---|---|---|
| Auto-scored mock exams | Realistic practice | `ChallengeEvaluator` | L |
| Adaptive quiz difficulty | Personalisation | `QuizEngine` | M |
| Spaced repetition schedule | Retention | progress + recommendations | M |
| Practical submission history | Reflection | `practicalSessions` | S |
| Question quality feedback | Content improvement | review workflow | M |
| Plagiarism/duplicate detection | Integrity | content registry | M |

### 6. AI features

| Feature | Value | Seam | Effort |
|---|---|---|---|
| Retrieval confidence + "don't know" | Trust | `AIRetrievalService` | M |
| Groundedness evaluation set | Quality | tests | M |
| Additional providers (Anthropic, Azure) | Choice | `ProviderRegistry` | M |
| Per-provider consent memory | UX/privacy | config | S |
| Conversation export | Study notes | conversation manager | S |
| Local embeddings model | Better retrieval | embedding index | L |
| Tool-calling for playback (safe) | Interaction | visualisation assistant | L |

### 7. Classroom and distribution

| Feature | Value | Seam | Effort |
|---|---|---|---|
| Exportable practical pack | Instructors | practicals + storage | M |
| Cohort progress import | Teaching insight | JSON import | M |
| Optional sync file | Multi-device | `LearningPersistence` | M |
| i18n | Reach | string extraction | L |
| Web/remote support | Access | architecture change | XL |
| Pre-release channel | Feedback | Marketplace | S |

### 8. Feature scoring

| Feature | Value | Effort | Risk | Recommendation |
|---|---|---|---|---|
| Async compile | High | M | Low | Do next |
| Workspace trust gate | High | S | Low | Do next |
| Graph/DP visualisations | High | L | Low | After H1 |
| Sandbox | High | XL | High | Investigate |
| Multi-language | High | XL | High | After abstractions |
| Auto-scored mocks | Medium | L | Medium | Later |
| i18n | Medium | L | Medium | Later |
| Sync | Medium | M | Medium | Opt-in only |

### 9. Anti-features (do not build)

| Idea | Why not |
|---|---|
| Hosted accounts/cloud sync by default | Contradicts local-first/privacy |
| Remote code execution service | Introduces infra, privacy and abuse risk |
| Automatic telemetry | Violates positioning |
| AI-generated content auto-published to bank | Undermines verification |
| Simulated compiler diagnostics | Undermines "real tooling" promise |

### 10. Design constraints for new features

1. Core stays platform-free unless host-only.
2. New privileged work goes through the host and a message protocol.
3. New algorithms require metadata, C code, generator, counters and tests.
4. New content requires verification tests.
5. New UI requires accessibility baseline.
6. New network egress requires consent and documentation.

## Code References

| Seam | File |
|---|---|
| Trace registry | `src/core/visualization/engine/VisualizationEngine.ts` |
| State shapes | `src/core/visualization/types/VisualizationState.ts` |
| Counters | `src/core/complexity/counters/**` |
| Providers | `src/core/ai/AIProvider.ts`, `providers/*` |
| Execution | `src/core/execution/*`, `src/core/compiler/*` |
| Routes | `src/webview/App.tsx` |
| Persistence port | `src/core/storage/LearningDataStore.ts` |
| Practice | `src/core/practice/PracticeService.ts` |

## Related Files

- `documents/44-Improvement-Roadmap.md`
- `documents/31-Scalability.md`
- `documents/41-Risk-Assessment.md`

## Dependencies

Depends on the chosen feature: compilers, workers, containers, providers, i18n tooling.

## Recommendations

Prioritise async compilation and workspace trust; then graph/DP visualisations; keep
local-first constraints for any sync/telemetry feature.

## Future Improvements

- Feature flag mechanism to ship experiments safely.
- Content pipeline for external contributors.
- Public roadmap with user voting.

## See also

- [44-Improvement-Roadmap.md](./44-Improvement-Roadmap.md)
- [31-Scalability.md](./31-Scalability.md)
- [43-Known-Issues.md](./43-Known-Issues.md)
