# 04 — Business Requirements Document (BRD)

## Purpose

To capture the business requirements of the Hack The Algorithms product in a
formal, testable form derived from the repository analysis.

## Overview

This BRD translates the observed product intent (algorithm learning loop) into
business requirements. It is complemented by the PRD
([05-Product-Requirements-Document-PRD.md](./05-Product-Requirements-Document-PRD.md))
and the TRD ([06-Technical-Requirements-Document-TRD.md](./06-Technical-Requirements-Document-TRD.md)).

## Detailed Sections

### 4.1 Business objectives

1. Improve algorithm learning outcomes by making execution observable.
2. Close the theory-practice gap through local C execution and testing.
3. Provide offline-capable learning assets (privacy-first AI).
4. Increase engagement through practice, quizzes, challenges and progress
   tracking.

### 4.2 Business requirements

| ID | Requirement | Category | Source |
|---|---|---|---|
| BR-1 | The product shall provide interactive algorithm visualizations. | Functional | Phase 2 |
| BR-2 | The product shall support deterministic step-by-step execution. | Functional | Phase 2 |
| BR-3 | The product shall allow users to compile and run C code locally. | Functional | Phase 5 |
| BR-4 | The product shall provide theoretical complexity analysis. | Functional | Phase 4 |
| BR-5 | The product shall provide instrumented operation counting. | Functional | Phase 4 |
| BR-6 | The product shall provide performance benchmarking. | Functional | Phase 4 |
| BR-7 | The product shall provide practice assessments (questions, quizzes, challenges, practicals, viva). | Functional | Phase 6 |
| BR-8 | The product shall offer an AI tutor with local and external providers. | Functional | Phase 7 |
| BR-9 | The product shall store learning progress locally. | Non-functional / Functional | Phase 6 |

### 4.3 Non-functional business requirements

- **Usability:** Zero-install usage for users with GCC installed; otherwise a
  clear diagnostic message (`GET_COMPILER_STATUS` / compiler status flow).
- **Privacy:** Learning progress and AI context must not leave the machine
  without explicit consent (`daaCompanion.ai.allowExternalContext`).
- **Reliability:** Benchmark and comparison runs must be cancellable and
  timeout-bounded.

## Code References

- `src/core/complexity/**`, `src/core/playground/**`, `src/core/practice/**`,
  `src/core/ai/**`, `src/shared/constants/index.ts`.

## Related Files

- [05-PRD](./05-Product-Requirements-Document-PRD.md), [06-TRD](./06-Technical-Requirements-Document-TRD.md), [41-Risk-Assessment.md](./41-Risk-Assessment.md).

## Dependencies

- Local C toolchain (GCC / MSYS2 / MinGW / TDM / Strawberry / Xcode CLT / build-essential).

## Recommendations

- Convert BRD categories into acceptance criteria in the PRD.

## Future Improvements

- Expand business coverage to collaborative learning features.

---

**Evidence used:** `CHANGELOG.md`, `src/core/**`, `package.json`.

**Unable to determine from repository:** formal business KPI baselines, pricing,
or compliance certifications.
