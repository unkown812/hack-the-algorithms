# 49 — Glossary

## Purpose

Define the domain, product and technical vocabulary used across the repository and this
documentation set, so readers interpret terms consistently.

## Overview

Terms are grouped into algorithm/education, product, architecture, data and AI.

## Detailed sections

### 1. Algorithm and education terms

| Term | Definition |
|---|---|
| **DAA** | Design and Analysis of Algorithms — the academic subject this product supports |
| **Algorithm** | A finite sequence of steps that transforms input into output |
| **Time complexity** | Growth of operations as a function of input size |
| **Space complexity** | Growth of memory use as a function of input size |
| **Big-O (O)** | Asymptotic upper bound |
| **Big-Omega (Ω)** | Asymptotic lower bound |
| **Big-Theta (Θ)** | Tight asymptotic bound |
| **Best / average / worst case** | Complexity under the most favourable, typical, and least favourable inputs |
| **Auxiliary space** | Extra memory beyond the input |
| **Stable sort** | Preserves relative order of equal elements |
| **In-place** | Uses O(1) auxiliary space (or a small constant) |
| **Divide and conquer** | Split problem, solve subproblems, combine |
| **Greedy** | Locally optimal choice at each step |
| **Dynamic programming** | Solve overlapping subproblems and reuse results |
| **Backtracking** | Explore candidates and abandon invalid partial solutions |
| **Branch and bound** | Search with bounds to prune |
| **MST** | Minimum Spanning Tree |
| **Pseudocode** | Language-neutral algorithm description |
| **Dry run** | Step-by-step manual execution |
| **Viva** | Oral examination |
| **Practical** | Lab exercise with aim, theory, algorithm, code, output, conclusion |
| **MCQ** | Multiple-choice question |
| **Revision mode** | Practice restricted to previously incorrect questions |

### 2. Product terms

| Term | Definition |
|---|---|
| **DAA Learning Companion** | Product name used in UI and code constants |
| **Hack The Algorithms** | Marketplace display name and repository project name |
| **Module** | One of six learning stages: library, visualiser, playground, complexity, practice, AI |
| **Dashboard** | Entry page with quick actions and statistics |
| **Library** | Searchable algorithm catalogue |
| **Visualizer** | Step-through trace player |
| **Playground** | C editor + compiler + runner + debugger |
| **Complexity analyzer** | Theoretical + instrumented complexity view |
| **Performance lab** | Benchmarking UI |
| **Comparison lab** | Multi-algorithm comparison on one dataset |
| **Practice Centre** | Quizzes, challenges, practicals, viva, mocks, progress |
| **AI Assistant** | Conversational tutor and tools |
| **Onboarding** | Seven-module guided introduction |
| **Data classification** | Theoretical / Instrumented / Estimated / Measured labels |

### 3. Architecture terms

| Term | Definition |
|---|---|
| **Extension host** | Node.js process running the extension backend |
| **Webview** | Sandboxed Chromium view hosting the React UI |
| **postMessage** | VS Code API for host↔webview JSON messages |
| **Protocol** | Namespaced set of message types (playground/practice/AI) |
| **CSP** | Content Security Policy restricting webview resources |
| **Nonce** | Per-load random token authorising the script |
| **Composition root** | Where objects are wired (`openDashboard`) |
| **Adapter** | Host class translating VS Code/Node APIs for core services |
| **Facade** | Service aggregating subdomains (e.g., `PracticeService`) |
| **Port** | Interface for external effects (persistence, storage) |
| **Bundle** | esbuild output (`extension.js`, `webview.js`) |
| **VSIX** | VS Code extension package format |
| **Activation event** | Condition that loads the extension |

### 4. Data and persistence terms

| Term | Definition |
|---|---|
| **`LearningData`** | Versioned aggregate of all learning records |
| **globalState / workspaceState** | VS Code `Memento` persistence scopes |
| **SecretStorage** | OS-backed credential store exposed by VS Code |
| **Normalisation** | Merging stored data with defaults, dropping malformed fields |
| **Migration** | Transforming older data into the current schema |
| **Derived data** | Statistics recomputed from recorded events |
| **Draft** | AI-generated question pending review |
| **Approved question** | Reviewed draft eligible for quizzes |
| **Verified bank** | Curated, shipped questions (immutable at runtime) |

### 5. Complexity and measurement terms

| Term | Definition |
|---|---|
| **Instrumented count** | Operation count produced by executing a mirrored implementation |
| **Counting convention** | Documented rule for what each counter counts |
| **Benchmark** | Timed repeated execution on a fixed dataset |
| **Warm-up** | Runs discarded to reduce JIT/cache effects |
| **Trial** | One measured run |
| **Estimated space** | Model-based byte/stack approximation |
| **Measured time** | Observed duration during a benchmark |
| **Growth chart** | Counts/timings across input sizes |

### 6. AI terms

| Term | Definition |
|---|---|
| **Provider** | Adapter to an AI backend (`local`, `local-llm`, `openai`, `gemini`) |
| **Local knowledge provider** | Offline retrieval-based answerer |
| **Local LLM** | Ollama-compatible model server on the user's machine |
| **Explanation mode** | Beginner/detailed/step-by-step/exam/practical/interview/visual |
| **Context item** | Explicitly attached piece of data (code, step, diagnostics, etc.) |
| **Consent gate** | `allowExternalContext` flag controlling external context sharing |
| **Retrieval** | Selecting relevant bundled documents for a question |
| **Embedding index** | Hashed word/trigram vectors with IDF weighting |
| **Hybrid ranking** | Combining keyword and embedding scores |
| **Validator** | Checks answers for fabricated execution/measurement claims |
| **Streaming** | Delivering answer chunks as they are generated |
| **Prompt injection** | Malicious instructions embedded in content given to a model |
| **Groundedness** | Degree to which an answer is supported by retrieved sources |

### 7. Security terms

| Term | Definition |
|---|---|
| **Sandbox** | Isolation boundary limiting code capabilities; **not provided** here |
| **Process tree** | A process and all descendants |
| **Sanitised environment** | Minimal env vars passed to executed programs |
| **Argument injection** | Malicious compiler/runtime arguments; mitigated by validation |
| **Workspace trust** | VS Code's notion of whether a workspace is trusted; not yet enforced |
| **Secret redaction** | Removing credentials from logs/output |

### 8. Abbreviations

| Abbreviation | Meaning |
|---|---|
| CSP | Content Security Policy |
| GCC | GNU Compiler Collection |
| GDB | GNU Debugger |
| MI | GDB Machine Interface |
| SSE | Server-Sent Events |
| NDJSON | Newline-Delimited JSON |
| IDF | Inverse Document Frequency |
| LOC | Lines of Code |
| VSIX | VS Code extension package |
| DAA | Design and Analysis of Algorithms |
| MCQ | Multiple-Choice Question |
| MST | Minimum Spanning Tree |
| TSP | Travelling Salesperson Problem |

### 9. Terms that are easy to confuse

| Pair | Distinction |
|---|---|
| Theoretical vs instrumented | Reviewed Big-O vs counted operations |
| Estimated vs measured space | Model approximation vs recorded allocation |
| Benchmark timing vs native C | TypeScript instrumented run vs compiled C |
| Draft vs approved question | Pending review vs eligible for quizzes |
| Local vs local-LLM | Built-in corpus vs local model server |
| Library vs practice catalogue | 7 interactive algorithms vs 79 questions/23 challenges |
| `docs/` vs `documents/` | Historical docs vs this canonical suite |

## Code References

- `src/core/practice/types.ts`
- `src/core/ai/types/index.ts`
- `src/core/complexity/types/*`
- `src/core/visualization/types/*`
- `package.json`

## Related Files

- `documents/01-Project-Overview.md`
- `documents/12-Database-Design.md`
- `documents/20-Low-Level-Design.md`
- `documents/34-AEO.md`

## Dependencies

None.

## Recommendations

Link this glossary from the README and from algorithm pages; keep definitions stable to
support answer-engine consistency.

## Future Improvements

- Per-algorithm glossary entries.
- Machine-readable glossary for retrieval.

## See also

- [01-Project-Overview.md](./01-Project-Overview.md)
- [34-AEO.md](./34-AEO.md)
- [35-GEO.md](./35-GEO.md)
