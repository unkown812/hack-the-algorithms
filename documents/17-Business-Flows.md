# 17 — Business Flows

## Purpose

Describe the operational flows that make the product work as a learning system rather
than a collection of screens: the learning loop, content lifecycle, assessment scoring,
question review, privacy handling and release flow.

## Overview

Business flows are implemented as deterministic state transitions in the domain layer,
with the host enforcing persistence and consent. The key flows are:

1. Learn → Visualise → Implement → Analyse → Practise.
2. Curated content lifecycle (authored → verified → shipped).
3. Assessment lifecycle (build → attempt → score → derive → recommend).
4. Generated-question review (generate → validate → approve/reject → use).
5. Privacy/consent (select → filter → send → disclose).
6. Release (validate → package → publish).

## Detailed sections

### 1. Learning loop

```mermaid
flowchart LR
  A[Learn<br/>library + theory] --> B[Understand<br/>C code]
  B --> C[Visualize<br/>traces]
  C --> D[Implement<br/>playground]
  D --> E[Analyze<br/>counts + benchmarks]
  E --> F[Practice<br/>quiz/challenge/viva]
  F --> A
  F --> G[Progress<br/>derived stats]
  G --> H[Recommendations]
  H --> A
```

Each stage is independently usable; the loop is suggested by onboarding and the
dashboard, not enforced by navigation. Cross-links (detail → visualise/analyse/compare/
playground) make the intended sequence easy.

**Business rule:** no stage fabricates results. Visualisations are deterministic, counts
are instrumented, benchmarks are measured, and AI claims are validated.

### 2. Curated content lifecycle

```mermaid
flowchart TD
  AUTHOR[Author content in TypeScript/C] --> TYPE[TypeScript type check]
  TYPE --> VERIFY[Verification tests]
  VERIFY --> BUILD[Build bundle]
  BUILD --> SHIP[Ship in VSIX]
  SHIP --> USE[Used by UI/AI retrieval]
  USE --> FEEDBACK[Issue/PR]
  FEEDBACK --> AUTHOR
```

Evidence:

- Questions: `src/core/questions/*.ts`, verified by `tests/unit/questions/question-verification.test.ts`.
- Challenges: `src/core/challenges/challenges.ts`, `challenge-verification.test.ts`.
- Code output answers: README states they were produced by running the programs.
- Complexity counts: conventions plus counter tests.

**Rule:** generated content never enters the verified bank; it lives in a draft store
with its own status.

### 3. Assessment lifecycle

```mermaid
stateDiagram-v2
  [*] --> Built: buildQuiz(config)
  Built --> InProgress: startQuiz → attempt stored
  InProgress --> InProgress: answerQuiz / markQuestion
  InProgress --> Submitted: submitQuiz
  InProgress --> Abandoned: abandonQuiz (activeQuiz cleared, attempt remains)
  Abandoned --> InProgress: resume via GET_ACTIVE_QUIZ
  Submitted --> Derived: score, accuracy, topicBreakdown
  Derived --> Persisted: update wrong/correct counters
  Persisted --> [*]
```

Scoring rules:

- Each question carries marks; correct answers add, incorrect answers optionally deduct
  `negativeMarking` (default 0).
- `maxScore` is question count × marks.
- `accuracy` uses correct over total attempted/unanswered.
- Topic breakdown groups by `question.topic`.
- Revision recommendations derive from wrong answers and low topic accuracy.

Coding challenges use a different acceptance rule: **all** tests must pass for
`accepted`; otherwise the status reflects the failure class.

### 4. Progress derivation

Every `PracticeService` write performs:

1. Merge the change into current data.
2. `recomputeTopicProgress(data)`.
3. `computeStatistics(data)`.
4. Evaluate achievements.
5. Persist.

This guarantees statistics are a function of recorded events. The UI never edits
statistics directly.

### 5. Generated question review

```mermaid
flowchart TD
  REQ[Generate request] --> PROVIDER[Provider output]
  PROVIDER --> PARSE[QuestionJsonParser]
  PARSE --> VALIDATE[Structure + answer + explanation + duplicate checks]
  VALIDATE -->|invalid| REJECT[Rejected with issues]
  VALIDATE -->|valid| PENDING[Pending draft]
  PENDING --> HUMAN{Student review}
  HUMAN -->|approve| APPROVED[Approved store]
  HUMAN -->|reject + note| REJECTED[Rejected store]
  APPROVED --> PRACTICE[Eligible for quizzes]
  APPROVED -. never .-> VERIFIED[Verified bank]
  REJECTED --> DELETE[Delete/clear rejected]
```

Business value: AI can expand practice content without compromising the authority of the
verified bank.

### 6. Privacy and consent flow

```mermaid
flowchart LR
  SEL[User selects context chips] --> SHOW[Shown before sending]
  SHOW --> SEND[ASK_ASSISTANT]
  SEND --> CHECK{External provider?}
  CHECK -->|No| ALL[Send all context]
  CHECK -->|Yes| CONSENT{Consent enabled?}
  CONSENT -->|No| DOCS[Documentation only]
  CONSENT -->|Yes| ALL
  DOCS --> NOTICE[contextWithheld notice]
  ALL --> ANSWER[Answer + sources]
  NOTICE --> ANSWER
```

Business rule: the default provider is local, so a new user never sends data externally
unless they configure a provider and enable consent.

### 7. Release flow

```mermaid
sequenceDiagram
  participant M as Maintainer
  participant GH as GitHub
  participant CI as Actions
  participant MKT as Marketplace
  M->>GH: merge to main
  GH->>CI: ci.yml / test.yml
  CI->>CI: install, types, lint, compile, test, package
  M->>GH: publish GitHub release
  GH->>CI: release.yml
  CI->>CI: validate job
  CI->>MKT: publish job (marketplace env, VSCE_PAT)
```

Evidence: `.github/workflows/ci.yml`, `test.yml`, `release.yml`.

### 8. Support and troubleshooting flow

| Symptom | Business flow |
|---|---|
| Playground unavailable | Detect toolchain → show install hint → user installs → refresh |
| AI failed | Show provider error → user checks key/network → test connection |
| Progress lost | Import JSON or reset; state is local |
| Wrong complexity number | Check data class labels; theoretical vs measured distinction |
| Challenge rejected | Review per-case feedback; hidden inputs remain hidden |

### 9. Content ownership and licensing

- Code and content are MIT licensed (`LICENSE`).
- Bundled C practicals are educational reference material.
- AI-generated drafts are user-local and not part of the shipped corpus.
- External provider terms apply only to user-initiated requests.

### 10. Business rules summary

| ID | Rule | Enforcement |
|---|---|---|
| BR-1 | A solution is accepted only if all tests pass | `ChallengeEvaluator` |
| BR-2 | Generated questions require approval | Draft status workflow |
| BR-3 | User context requires consent for external AI | `AIService` filter |
| BR-4 | Statistics are derived, never entered | `PracticeService.write` |
| BR-5 | Operation counts are instrumented, not estimated | Counter engine |
| BR-6 | Benchmark timings are TypeScript, not native C | Benchmark runner + docs |
| BR-7 | No automatic code execution | Explicit user actions only |
| BR-8 | No secrets in the webview | SecretStorage + status only |
| BR-9 | No server-side data collection | No telemetry code |
| BR-10 | Verified content is immutable at runtime | Static modules |

### 11. Flow risks

| Flow | Risk | Control |
|---|---|---|
| Learning loop | Users skip stages | Onboarding + cross-links |
| Content | Drift between C, generators and counters | Verification tests |
| Assessment | Ambiguous scoring | Transparent policy + explanation |
| Generated questions | Low-quality approvals | Validation + human review |
| Privacy | User misunderstands external calls | Provider status + withheld notice |
| Release | Unproven pipeline | Manual dry-run recommended |

## Code References

| Flow | Files |
|---|---|
| Learning links | `src/webview/pages/AlgorithmDetail.tsx`, `App.tsx` |
| Content banks | `src/core/questions/*`, `challenges/challenges.ts`, `practicals/practicals.ts` |
| Assessment | `src/core/quizzes/*`, `challenges/ChallengeEvaluator.ts` |
| Progress derivation | `src/core/practice/PracticeService.ts`, `progress/*` |
| Review workflow | `src/core/ai/QuestionDraftService.ts`, `extension/ai/message-handler.ts` |
| Consent | `src/core/ai/AIService.ts` |
| Release | `.github/workflows/*.yml` |

## Related Files

- `documents/16-User-Flows.md`
- `documents/18-Data-Flows.md`
- `documents/39-Testing-Strategy.md`
- `documents/28-CICD.md`

## Dependencies

Static content modules, local toolchain, optional AI providers, GitHub Actions and
Marketplace credentials.

## Recommendations

1. Add an explicit content-verification checklist for new questions/challenges.
2. Track generated-question approval quality (how often approved items are later
   rejected by learners).
3. Add a progress export/import test to protect user ownership.
4. Dry-run the release workflow before the first public release.

## Future Improvements

- Content versioning independent of the extension release.
- Auto-scored mock exams.
- Cohort-level reporting for instructors (opt-in).

## See also

- [16-User-Flows.md](./16-User-Flows.md)
- [18-Data-Flows.md](./18-Data-Flows.md)
- [28-CICD.md](./28-CICD.md)
- [41-Risk-Assessment.md](./41-Risk-Assessment.md)
