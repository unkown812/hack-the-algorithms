# 17 — Business Flows

## Purpose

To describe the business process flows of the product from a business analyst's
perspective.

## Overview

Business flows mirror the learning loop and the assessment lifecycle.

## Detailed Sections

### 17.1 Learning delivery flow

1. Student selects an algorithm (business step: learn).
2. Consumes theory/pseudocode/C code (understand).
3. Runs visualization (visualize).
4. Writes/reads C implementation (implement).
5. Analyzes complexity (analyze).
6. Practices with questions/quizzes/challenges (practice).

### 17.2 Assessment flow

1. Question/quiz/challenge presented.
2. Student answers (learning feedback immediate; test/revision modes deferred).
3. Submission judged; score computed transparently.
4. Progress recorded; recommendations recomputed.

### 17.3 AI-assisted learning flow

1. Student asks for explanation/tutor help.
2. Assistant retrieves from verified local corpus or provider.
3. Answer delivered; follow-ups and task-specific follow-ups supported.

## Code References

- `src/core/questions/**`, `src/core/quizzes/**`, `src/core/challenges/**`,
  `src/core/ai/**`.

## Related Files

- [16-User-Flows.md](./16-User-Flows.md), [18-Data-Flows.md](./18-Data-Flows.md), [41-Risk-Assessment.md](./41-Risk-Assessment.md).

## Dependencies

- Question bank, quiz engine, AI services.

## Recommendations

- Align business flows with acceptance criteria in PRD.

## Future Improvements

- Analytics-driven personalization (privacy permitting).

---

**Evidence used:** `src/core/questions/**`, `src/core/quizzes/**`,
`src/core/challenges/**`, `CHANGELOG.md`.

**Unable to determine from repository:** formal business process models (BPMN).

---
