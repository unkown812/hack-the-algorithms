# 05 — Product Requirements Document (PRD)

## Purpose

To define the product requirements of the Hack The Algorithms extension, derived
exclusively from repository analysis.

## Overview

This PRD captures the vision, scope, requirements and acceptance criteria of the
product. Related documents: BRD (`04-Business-Requirements-Document-BRD.md`),
TRD (`06-Technical-Requirements-Document-TRD.md`), Software Architecture
(`07-Software-Architecture.md`).

## Detailed Sections

### 5.1 Vision

Enable computer science students to **learn, understand, visualize, implement,
analyze and practice** algorithms for Design and Analysis of Algorithms directly
inside Visual Studio Code, closing the gap between theoretical complexity and
practical implementation behavior.

### 5.2 Problem statement

Algorithm education frequently remains at the level of static pseudocode: students
read complexity classes but never observe how arrays, pointers or state evolve
during execution. Benchmark numbers are consequently disconnected from
implementation reality.

### 5.3 Goals and objectives

- Make execution observable at instruction granularity.
- Measure complexity with instrumented, reproducible operation counts.
- Provide a full practice loop (learn → visualize → implement → test → practice).
- Offer an AI tutor that is privacy-first and provider-agnostic.

### 5.4 Target users and personas

- **P1 — Self-directed student:** wants quick conceptual understanding.
- **P2 — Course-assisted student:** follows a university DAA practical sequence.
- **P3 — Educator:** may reuse reference implementations and practicals.

### 5.5 Success metrics and KPIs

Unable to determine from repository: quantitative adoption/retention KPIs were not
recorded in the codebase. Proposed KPIs grounded in the product: visualization
usage rate, quiz/challenge completion rate, time-to-accepted-coding-solution, AI
usage rate.

### 5.6 Features

| Feature area | Requirement summary |
|---|---|
| Dashboard & library | Phase 1 |
| Visualization | Phase 2 |
| Practical reference material | Phase 3 |
| Complexity suite | Phase 4 |
| Code playground & debugging | Phase 5 |
| Practice centre | Phase 6 |
| AI assistant | Phase 7–7.2 |
| Release hardening | Phase 8 |

### 5.7 Functional requirements

| ID | Requirement | Phase |
|---|---|---|
| FR-1 | The user shall browse algorithm entries by category. | 1 |
| FR-2 | The user shall open an algorithm detail page with theory, pseudocode, C code, complexities. | 1 |
| FR-3 | The visualizer shall generate deterministic execution traces. | 2 |
| FR-4 | The visualizer shall support playback controls and state highlighting. | 2 |
| FR-5 | The analyzer shall separate THEORETICAL / INSTRUMENTED / ESTIMATED / MEASURED values. | 4 |
| FR-6 | The playground shall compile C via locally detected GCC and surface diagnostics. | 5 |
| FR-7 | The playground shall run programs with timeouts, cancellation and output caps. | 5 |
| FR-8 | The debugger shall support GDB machine interface sessions. | 5 |
| FR-9 | The practice centre shall support MCQs, quizzes, output prediction, find-the-error, complexity challenges, coding challenges. | 6 |
| FR-10 | The AI assistant shall support local, local-llm, OpenAI and Gemini providers. | 7 |
| FR-11 | The AI assistant shall support streaming, retrieval, follow-ups and conversation controls. | 7.1 |
| FR-12 | The AI assistant shall implement consent-gated context transfer. | 7 |

### 5.8 Non-functional requirements

- Offline operation for learning content and local provider.
- No credential persistence outside VS Code SecretStorage.
- Webview CSP with per-load nonce.
- Timeout for AI requests and benchmark runs.

### 5.9 Acceptance criteria

From the Phase 8 release readiness remediation and acceptance documentation:
deep links queued until webview readiness; dashboard theme follows VS Code theme;
CSP uses per-load random nonce; navigation landmark and `aria-current`;
windowed step timeline (30 steps); onboarding module tests.

### 5.10 Constraints, dependencies, milestones, assumptions, future scope, open questions

- Constraints: VS Code extension host runtime, local C toolchain.
- Milestones: Phase 1 through Phase 8 releases (v0.1.0 → v0.6.4).
- Assumptions: GCC toolchain installed for execution features.
- Future scope: graph/DP/greedy visualizations, web companion.
- Open questions: external hosting strategy, public content ingestion.

---

**Evidence used:** `CHANGELOG.md`, `docs/PHASE*.md`, `src/core/**`.

**Unable to determine from repository:** legal/compliance requirements and market metrics.

## Code References

- `CHANGELOG.md`, `docs/PHASE*.md`, `src/core/**`.

## Related Files

- [04-Business-Requirements-Document-BRD.md](./04-Business-Requirements-Document-BRD.md),
  [06-Technical-Requirements-Document-TRD.md](./06-Technical-Requirements-Document-TRD.md),
  [07-Software-Architecture.md](./07-Software-Architecture.md).

## Dependencies

- VS Code extension host runtime.

## Recommendations

- Convert BRD categories into acceptance criteria in the TRD.

## Future Improvements

- Expand product scope to collaborative learning features.

---

**Evidence used:** `CHANGELOG.md`, `docs/PHASE*.md`, `src/core/**`.

**Unable to determine from repository:** legal/compliance requirements and market metrics.
