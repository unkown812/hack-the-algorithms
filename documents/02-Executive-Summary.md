# 02 — Executive Summary

## Purpose

To give decision-makers (engineering leadership, product owners, investors and
stakeholders) a concise but complete summary of the Hack The Algorithms
repository: what was built, how it is built, and where it stands.

## Overview

The Hack The Algorithms repository is a single-repository, single-extension
product: an educational Visual Studio Code extension that teaches design and
analysis of algorithms through interactive visualization, local C execution,
complexity analysis and an AI-assisted tutor.

**Core philosophy:** *Learn → Understand → Visualize → Implement → Analyze → Practice.*

The product is delivered as one installable VS Code extension (`hack-the-algorithm`,
v`0.6.4`) that contains:

1. An interactive dashboard and algorithm library.
2. Deterministic algorithm visualizations with step playback.
3. A C code playground with real local GCC compilation, execution, debugging (GDB)
   and test-case evaluation.
4. A complexity analysis and performance lab.
5. A practice centre (questions, quizzes, challenges, practicals, mock exams,
   viva, progress).
6. An AI learning assistant with offline/local-first providers, streaming,
   semantic retrieval and privacy controls.

There is no mandatory backend: the learning content and progress data are stored
locally (VS Code global/workspace state and SecretStorage), while the AI assistant
can optionally use OpenAI or Gemini or a local model server.

## Detailed Sections

### 2.1 Repository at a glance

| Aspect | Value |
|---|---|
| Type | VS Code extension (Education / Visualization) |
| Language | TypeScript 5.7 (strict) |
| UI framework | React 18.3 |
| Host runtime | VS Code Extension API `^1.85.0` |
| Build tool | esbuild (dual bundle) |
| UI state | React hooks + design tokens (no external store) |
| Local persistence | VS Code global/workspace state, SecretStorage |
| Content | Algorithm registry, C code data, question banks, prompts |

### 2.2 Feature summary by phase

| Phase | Deliverable | Status |
|---|---|---|
| 1 | Dashboard, library, detail, Activity Bar explorer | Complete |
| 2 | Visualization engine, playback, sorting/searching renderers | Complete |
| 3 | C DAA practicals | Complete |
| 4 | Complexity analyzer, counters, benchmarks, reports, learning content | Complete |
| 5 | C playground: compile/run/debug/tests | Complete |
| 6 | Practice centre, quizzes, challenges, progress | Complete |
| 7 | AI assistant, tutors, privacy-first providers | Complete |
| 7.1 | Streaming, semantic retrieval, local LLM, review workflow | Complete |
| 7.2 | Assistant completion pass, learning plan, follow-ups | Complete |
| 8 | Release readiness, onboarding, navigation, accessibility, CI/CD, release close | Complete |

### 2.3 Key engineering metrics

| Metric | Value |
|---|---|
| Source LOC (approx.) | 41,858 (`src/`), distribution: core 24,701 / webview 14,723 / extension 2,093 / shared 341 |
| Source files | 252 (178 `.ts`, 67 `.tsx`) |
| Core modules (top-level `src/core/` areas) | ~30 |
| Webview pages | 15 |
| Webview components | 51 |
| AI provider implementations | 4 (LocalKnowledgeProvider, LocalLLMProvider, OpenAIProvider, GeminiProvider) |
| Algorithms in registry | 8 (5 sorting, 2 searching) |
| Algorithm categories declared | 8 |
| Curated questions | 79 (ten categories) |
| Coding challenges | 23 |
| Practicals / mock exams / viva | 10 practicals, mock exams, 27 viva questions |
| Unit tests | 37 vitest files under `tests/unit/` plus VS Code harness tests in `test/` |
| CI workflows | 3 (`ci.yml`, `test.yml`, `release.yml`) |

### 2.4 Architecture summary

- **Two-process product:** VS Code extension host (Node) + in-webview React UI.
- **Communication:** single WebviewMessage postMessage protocol typed in
  `src/shared/constants/index.ts` (`WEBVIEW_MESSAGE_TYPES`, `PLAYGROUND_MESSAGES`,
  `PRACTICE_MESSAGES`, `AI_MESSAGES`) plus dedicated AI/editor/playback messages.
- **Computation location:** deterministic analytics (Phase 4) and process work
  (Phase 5) run inside the extension host to avoid blocking the UI thread; benchmark
  timing describes the instrumented TypeScript execution, not native C output.

### 2.5 Business value

- Turns abstract algorithm theory into observable, step-level behavior.
- Closes the loop from theory → visualization → C implementation → automated
  testing → practice → feedback.
- Offline-first learning content; AI is optional and privacy-gated.

## Code References

- `package.json`, `src/extension/extension.ts`, `src/webview/App.tsx`,
  `src/core/algorithms/registry.ts`.

## Related Files

- [01-Project-Overview](./01-Project-Overview.md),
  [05-Product-Requirements-Document-PRD.md](./05-Product-Requirements-Document-PRD.md),
  [07-Software-Architecture.md](./07-Software-Architecture.md).

## Dependencies

- VS Code `^1.85.0`, Node 18 target, TypeScript 5.7, React 18.3.

## Recommendations

- Adopt this executive summary as the canonical one-page product narrative for
  marketplace listing and investor updates.

## Future Improvements

- Expand registry beyond sorting/searching (graphs, DP, greedy, string matching).

---

**Evidence used:** `package.json`, `src/extension/extension.ts`,
`src/webview/App.tsx`, `src/shared/constants/index.ts`,
`src/core/algorithms/registry.ts`, `CHANGELOG.md`.

**Unable to determine from repository:** exact market/user metrics (adoption,
retention) — none were part of the repository.
