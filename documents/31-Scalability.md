# 31 — Scalability

## Purpose

To assess scalability characteristics and limits of the design.

## Overview

The product is a local-first VS Code extension; scalability questions are mostly
about content volume, retrieval index size and multi-user scenarios.

## Detailed Sections

### 31.1 Current architecture limits

- Single-user, single-window model; local storage.
- Retrieval: local embedding index (hashed word/character-trigram vectors with
  IDF weighting, hybrid ranking) — scales to bundled corpus size.

### 31.2 Growth considerations

- Adding many algorithms increases trace-generation and benchmark cost.
- Question banks and practicals grow over time; no server-side scaling needed.

### 31.3 Out of scope

- Multi-tenant, multi-user server architecture (not present in repository).

## Code References

- `src/core/ai/AIRetrievalService.ts`, `src/core/storage/**`.

## Related Files

- [30-Performance.md](./30-Performance.md), [38-Monitoring.md](./38-Monitoring.md).

## Dependencies

- Local compute.

## Recommendations

- Revisit index strategy if corpus grows beyond bundled set.

## Future Improvements

- Server-assisted retrieval for very large corpora.

---

**Evidence used:** `src/core/ai/AIRetrievalService.ts`, `src/core/storage/**`.

**Unable to determine from repository:** capacity planning data.
