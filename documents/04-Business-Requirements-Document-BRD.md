# 04 — Business Requirements Document (BRD)

## Purpose

Capture the business context, goals, stakeholders, success measures, scope boundaries
and constraints that justify the DAA Learning Companion and govern its release. The
document is derived from the shipped product and the repository's own release records;
it does not invent commercial commitments that are absent from the repository.

## Overview

The extension addresses a persistent educational gap: students learn algorithm theory,
visualisation, C implementation, complexity measurement and exam practice in separate
tools. The product unifies them in the editor, with an offline-first, zero-infrastructure
operating model. The business model evidenced by the repository is an **open-source,
MIT-licensed VS Code Marketplace extension** (`LICENSE`, `package.json`). No pricing,
subscription, advertising or organisational tenancy code exists.

## Detailed sections

### 1. Business context

| Factor | Observation | Evidence |
|---|---|---|
| Distribution channel | VS Code Marketplace (publisher `ukown812`) | `package.json` |
| Licence | MIT — free use, modification, redistribution | `LICENSE` |
| Cost model | No server, no database, no mandatory paid API | source tree |
| Competitive gap | Tools specialise; this integrates six learning stages | `README.md` |
| Adoption barrier | Requires VS Code; playground requires GCC | `package.json`, `src/core/compiler` |
| Privacy posture | Local by default; cloud AI opt-in | `src/core/ai/types/index.ts` |

### 2. Business goals

| ID | Goal | Rationale | Success signal |
|---|---|---|---|
| BG-1 | Reduce context switching in DAA study | One panel for theory, trace, code, measurement, practice | Module cross-links and shared algorithm IDs |
| BG-2 | Make complexity tangible | Students confuse Big-O with measured behaviour | Four-class data model and benchmark reports |
| BG-3 | Teach with real tooling | Simulated compile/run misleads learners | Real GCC/GDB adapters |
| BG-4 | Work offline and privately | Campus/lab networks are restricted; data sensitivity | `local` default provider, local state only |
| BG-5 | Support exam preparation | Practicals and viva dominate assessment | 10 practicals, 27 viva, 4 mock exams |
| BG-6 | Remain maintainable by a small team | Low operational overhead | No backend; 41.8k LOC TypeScript; 38 test files |
| BG-7 | Be publishable on the Marketplace | Distribution reach | Icon, metadata, VSIX pipeline present |

### 3. Stakeholders

| Stakeholder | Interest | Influence | Engagement |
|---|---|---|---|
| Students (primary users) | Learn and pass assessments | High (adoption) | Usability and content quality |
| Course instructors | Practical/lab alignment | Medium | Practical structure, viva bank |
| Maintainer / publisher | Correct, safe, publishable extension | High | Release gate, security, docs |
| Contributors | Clear conventions and tests | Medium | `docs/DEVELOPMENT.md`, this suite |
| Marketplace reviewers | Policy compliance, no malware | High (gate) | CSP, no shell execution, documented limits |
| AI providers (optional) | Correct API usage | Low | Provider adapters only |
| Open-source community | Licence clarity | Low | MIT licence |

### 4. Scope

**In scope (delivered):** algorithm library, deterministic visualisation, reviewed C
code, complexity analysis and benchmarking, C compile/run/debug, practice and
assessment, progress, AI tutor, onboarding, CI and packaging.

**Out of scope (evidenced):** hosted backend, accounts, payments, cloud sync, classroom
management, multi-language execution, mobile/web app, telemetry service.

**Scope boundaries that matter commercially:**

- No data leaves the machine unless the user configures an external AI provider.
- No recurring infrastructure cost is incurred by the publisher.
- Support burden concentrates on local toolchain issues (GCC/GDB) and platform
  differences.

### 5. Success measures

The repository contains no analytics SDK, no telemetry endpoint and no usage database.
Therefore business success cannot currently be measured from the product. Suggested
measures, to be collected only with consent, are:

| Measure | Definition | Target (proposed) |
|---|---|---|
| Activation rate | Installs that open the dashboard | ≥ 60% |
| Learning-loop completion | Users who visit ≥ 4 of 6 modules | ≥ 25% |
| Practice engagement | Users completing ≥ 1 quiz | ≥ 40% |
| Challenge success | Accepted submissions / attempts | ≥ 50% |
| Toolchain availability | Playground users with usable GCC | ≥ 80% |
| Retention | Week-2 active users | ≥ 20% |
| Crash/activation failure | Host errors per 1,000 activations | < 5 |

These targets are **proposals**, not implemented metrics. The absence of measurement is
recorded in [36-Observability.md](./36-Observability.md).

### 6. Constraints

| Constraint | Impact | Source |
|---|---|---|
| VS Code ≥ 1.85 | Limits API surface; excludes older IDEs | `package.json` |
| C only for execution | Non-C learners cannot use playground/challenges | `src/core/playground/types.ts` |
| Local toolchain required | Feature unavailable without GCC/GDB | `src/core/compiler/CompilerDetector.ts` |
| Timeout is not a sandbox | Untrusted code risk | `docs/SECURITY.md` |
| Marketplace approval | Content and security review | release workflow |
| MIT licence | Derivatives may be redistributed | `LICENSE` |
| Single publisher account | Release credential dependency | `.github/workflows/release.yml` |

### 7. Assumptions

1. Users have VS Code 1.85 or newer and permission to run local binaries.
2. A meaningful share of users can install GCC (bundled toolchain is not provided).
3. Students study offline or on restricted networks often enough to justify local AI.
4. Bundled content is authoritative enough for exam preparation.
5. The maintainer can support Windows, macOS and Linux at the documented level.

### 8. Business risks (summary)

| Risk | Business effect | Mitigation |
|---|---|---|
| No usage measurement | Cannot prove impact or prioritise | Consent-based local analytics |
| Toolchain friction | Perceived as broken | Detection + install hints + templates |
| Arbitrary code execution | Reputational/security incident | Documented limits; future sandbox |
| Documentation drift | Support load | This documentation set; release checklist |
| Unused dependencies | Package bloat, audit noise | Dependency pruning |
| Single-maintainer bus factor | Continuity risk | Contribution guide and tests |

Full register: [41-Risk-Assessment.md](./41-Risk-Assessment.md).

### 9. Release decision criteria

A stable public release should require, at minimum:

1. Green type-check, lint, compile and unit tests in CI.
2. A packaged VSIX that installs and activates in a clean VS Code profile.
3. Verified primary navigation and deep links.
4. Documented, tested toolchain behaviour on at least one platform per OS.
5. Dependency audit with no unresolved critical advisory.
6. Security limitations (execution sandbox, AI content) stated in Marketplace copy.

The current state satisfies (1) locally and partially (2)–(6); see
[43-Known-Issues.md](./43-Known-Issues.md).

## Code References

| Requirement area | Evidence |
|---|---|
| Distribution metadata | `package.json` (`publisher`, `icon`, `repository`, `bugs`, `homepage`) |
| Licence | `LICENSE` |
| Offline default | `DEFAULT_AI_CONFIGURATION` in `src/core/ai/types/index.ts` |
| Toolchain dependency | `src/core/compiler/CompilerDetector.ts` |
| Release automation | `.github/workflows/release.yml` |
| Scope exclusions | absence of server/database/telemetry code across `src/` |

## Related Files

- `README.md`
- `CHANGELOG.md`
- `docs/PRD.md`
- `docs/PHASE8_REPORT.md`
- `documents/05-Product-Requirements-Document-PRD.md`

## Dependencies

VS Code Marketplace account and `VSCE_PAT` secret for publication; GCC/GDB on user
machines; optional AI provider accounts owned by users.

## Recommendations

1. Add consent-based, local-first outcome measurement before claiming impact.
2. Publish an explicit platform support matrix.
3. Add a Marketplace "security and limitations" section.
4. Establish a release checklist tied to the acceptance criteria in
   `docs/PHASE_8_AUDIT_REPORT.md` §10.

## Future Improvements

- Instructor packs and classroom deployment guidance.
- Optional anonymised cohort analytics for institutions.
- Accessibility conformance statement as a market differentiator.

## See also

- [02-Executive-Summary.md](./02-Executive-Summary.md)
- [05-Product-Requirements-Document-PRD.md](./05-Product-Requirements-Document-PRD.md)
- [41-Risk-Assessment.md](./41-Risk-Assessment.md)
- [44-Improvement-Roadmap.md](./44-Improvement-Roadmap.md)
