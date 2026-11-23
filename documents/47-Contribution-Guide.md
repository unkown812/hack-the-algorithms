# 47 — Contribution Guide

## Purpose

Explain how to contribute code, content, tests or documentation to the project, and what
reviewers expect. It complements [46-Development-Guidelines.md](./46-Development-Guidelines.md),
which covers the mechanics.

## Overview

The project is MIT-licensed and published as a VS Code extension. Contributions are
accepted through GitHub issues and pull requests. The repository does **not** contain a
`CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, issue templates or PR templates at the analysed
revision; this document proposes a process consistent with the existing workflow.

## Detailed sections

### 1. Before you start

| Step | Why |
|---|---|
| Search existing issues | Avoid duplicates |
| Open an issue for non-trivial changes | Agree on scope |
| Read [07-Software-Architecture.md](./07-Software-Architecture.md) | Respect the host/webview boundary |
| Read [48-Coding-Standards.md](./48-Coding-Standards.md) | Match style |
| Run the validation commands | Establish a green baseline |

### 2. What to contribute

| Type | Examples | Notes |
|---|---|---|
| Bug fixes | Deep links, UI, execution edge cases | Include a regression test |
| Algorithm support | Metadata, C code, generator, counters | Use the algorithm checklist |
| Content | Questions, challenges, practicals, viva | Must pass verification tests |
| Tests | Unit/integration coverage | Highest leverage |
| Docs | `documents/`, `docs/` | Keep one source of truth |
| Accessibility | Focus, labels, alternatives | Include evidence |
| Performance | Compile/worker/memoisation | Include measurements |

### 3. Scope guidance

**In scope:** C-based DAA learning, deterministic visualisation, complexity measurement,
assessment, local-first AI, accessibility, reliability.

**Out of scope without prior agreement:** hosted backend, accounts, telemetry, new
languages (large), sandbox runtime, major UI redesign, renaming public commands/ids.

### 4. Workflow

```mermaid
flowchart LR
  F[Fork/branch] --> I[Implement + tests]
  I --> V[Validate locally]
  V --> P[Open PR]
  P --> R[Review]
  R -->|changes| I
  R -->|approve| M[Merge]
```

1. Branch from `main`/`master` (the repository uses both names across workflows).
2. Keep commits focused; use descriptive messages.
3. Implement with tests.
4. Run:

```bash
npm ci
npm run check-types
npm run lint
npm run compile
npm test
npx vsce package --no-dependencies
```

5. Open a PR describing the problem, approach, tests and risks.

### 5. Pull request expectations

| Area | Expectation |
|---|---|
| Description | Problem, solution, alternatives, risks |
| Tests | Added/updated; explain manual checks |
| Docs | Updated if behaviour/protocol changes |
| Changelog | Entry for user-visible changes |
| Scope | No unrelated refactors |
| Security | No secrets; no new shell usage |
| Accessibility | New UI has labels/focus handling |
| Compatibility | No breaking command/config changes without discussion |

### 6. Review checklist

- Does it respect `core`/`extension`/`webview` boundaries?
- Are privileged operations in the host?
- Are errors actionable and secret-free?
- Is the change covered by tests?
- Does it preserve determinism of traces/counts?
- Does it avoid fabricating educational results?
- Are new dependencies justified and used?
- Is documentation updated?
- Does it work in light and dark themes?
- Is keyboard access preserved?

### 7. Content contribution rules

1. Every question needs a correct answer **and** an explanation.
2. Code-output answers must be produced by running the code.
3. Complexity challenges must state the counting assumptions.
4. Challenges require hidden tests and a reference solution.
5. Practicals follow the university-paper structure.
6. No copyrighted text without permission.
7. Content must pass `question-verification` / `challenge-verification` tests.

### 8. Commit messages

Observed style: phase-prefixed, imperative, sometimes with a body.

```
Phase 8: fix onboarding deep link in the webview allow-list

The OPEN_VIEW handler omitted 'onboarding', so the queued deep link was
dropped. Add it to the navigable view set and cover it with a test.
```

Avoid: vague messages, mixing unrelated changes, committing build output.

### 9. Licensing and attribution

- Contributions are under the MIT licence (`LICENSE`).
- No CLA or DCO is present in the repository.
- Do not add third-party code without a compatible licence and attribution.
- Do not add AI attribution footers unless the project asks for them.

### 10. Security disclosures

There is no root `SECURITY.md`. Until one exists, report vulnerabilities privately to the
publisher rather than opening a public issue. Recommended contents for a future
`SECURITY.md`: supported versions, contact, scope, response expectations.

### 11. Code of conduct

Unable to determine from repository: no `CODE_OF_CONDUCT.md` exists. Recommended
adoption: Contributor Covenant or a short project-specific policy.

### 12. Getting help

| Need | Channel |
|---|---|
| Bug | GitHub issue (`bugs.url`) |
| Question | GitHub discussions/issues (if enabled) |
| Security | Private report to publisher |
| Design | Issue with proposal before PR |

## Code References

- `LICENSE`
- `package.json` (`repository`, `bugs`, `homepage`)
- `.github/workflows/*` (validation expectations)

## Related Files

- `documents/46-Development-Guidelines.md`
- `documents/48-Coding-Standards.md`
- `documents/39-Testing-Strategy.md`

## Dependencies

GitHub, npm, VS Code, optional GCC/GDB.

## Recommendations

1. Add `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md` and templates at the root.
2. Link this guide from the README.
3. Define a support matrix for PRs (platforms/toolchains).

## Future Improvements

- Automated PR checks (lint, types, tests, size).
- Good-first-issue labels.
- Contributor recognition.

## See also

- [46-Development-Guidelines.md](./46-Development-Guidelines.md)
- [48-Coding-Standards.md](./48-Coding-Standards.md)
- [41-Risk-Assessment.md](./41-Risk-Assessment.md)
