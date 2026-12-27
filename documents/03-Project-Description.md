# 03 — Project Description

## Purpose

To describe the project, its purpose, scope, stakeholders and evolution in
narrative form.

## Overview

Hack The Algorithms is an educational VS Code extension that helps students
understand, visualize, implement and analyze algorithms for Design and Analysis
of Algorithms (DAA) directly inside the editor.

The user journey implemented by the repository is:

1. Learn — read curated theory, pseudocode and complexity content.
2. Understand — visualize an algorithm step by step.
3. Implement — write C code in the embedded playground and compile/run it locally.
4. Analyze — inspect instrumented operation counts, benchmarks, space usage.
5. Practice — answer questions, quizzes, coding challenges, practicals, viva.
6. Receive AI guidance — optional, privacy-gated, provider-agnostic.

## Detailed Sections

### 3.1 Problem statement

Students of algorithms often rely on static pseudocode or textbook descriptions
and never observe how state evolves. This creates a gap between theoretical
complexity classes and practical implementation behavior.

### 3.2 Solution

The extension bridges theory and practice inside the editor: deterministic
visual traces, real C execution through local GCC, source-mapped debugging through
GDB, instrumented complexity counting and a practice/assessment loop.

### 3.3 Scope

**In scope:** dashboard, algorithm library and detail views; visualization
(sorting, searching); complexity analysis (theoretical, instrumented, measured);
C playground (compile, run, debug, test, templates, history); practice centre
(questions, quizzes, challenges, practicals, mock exams, viva, progress);
AI assistant (offline + external providers).

**Out of scope (as implemented):** native C compilation by the webview (all
process work happens in the host), cloud content services, user accounts, and
multi-user collaboration.

### 3.4 Stakeholders

- Students learning DAA.
- Educators (content is C-based, university practical oriented).
- The maintainer/development team (phased delivery).
- VS Code marketplace users.

## Code References

- `README.md`, `CHANGELOG.md`, `docs/PHASE*.md`.

## Related Files

- [01-Project-Overview.md](./01-Project-Overview.md), [04-BRD.md](./04-Business-Requirements-Document-BRD.md), [05-PRD.md](./05-Product-Requirements-Document-PRD.md).

## Dependencies

- VS Code extension host runtime.

## Recommendations

- Maintain the phase-based narrative when extending.

## Future Improvements

- Publish a web companion for remote/collaborative learning.

---

**Evidence used:** `README.md`, `CHANGELOG.md`, `docs/PHASE3.md`, `src/`.

**Unable to determine from repository:** the actual stakeholder registry and
business KPI baselines.
