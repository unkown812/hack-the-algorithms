# 34 — AEO (Answer Engine Optimization)

## Purpose

Assess how ready the product's content is to be surfaced by answer engines — search
features, AI overviews, documentation assistants and in-product retrieval. For this
project, AEO applies both externally (web/GitHub) and internally (the built-in AI
retrieval).

## Overview

The repository already contains unusually answer-shaped content: algorithm theory,
problem statements, approaches, pseudocode, complexity tables, practical papers and viva
answers. This is strong raw material. The weaknesses are discoverability metadata,
consistent question framing, and a single canonical location for facts.

## Detailed sections

### 1. What "answer engine" means here

| Engine | Surface | Relevance |
|---|---|---|
| Search snippets | GitHub/Marketplace search | Listing and README |
| AI overviews | Web search assistants | Public docs only |
| In-product retrieval | `AIRetrievalService` | Primary, already implemented |
| IDE assistant | The assistant itself | Grounded answers |

### 2. Content inventory for answers

| Content | Format | Answer value |
|---|---|---|
| Algorithm theory | prose | High |
| Problem statement | prose | High |
| Approach | prose | High |
| Pseudocode | line array | High |
| Complexity (best/avg/worst/space) | metadata | Very high |
| Derivations + assumptions | structured | Very high |
| C implementations | code | High |
| Line explanations | structured | High |
| 79 questions + explanations | structured | Very high |
| Viva Q&A (27) | structured | Very high |
| Practicals (10) | structured | Very high |
| Complexity learning topics (18) | structured | High |
| AI system prompt | prose | Governs tone |

### 3. Strengths

1. **Direct answers.** Viva questions have expected answers; questions have
   explanations; complexity has explicit classes.
2. **Verifiability.** Counts are instrumented; code is compilable; statements can be
   checked.
3. **Structure.** Types enforce fields (`Question`, `VivaQuestion`, `PracticalExercise`).
4. **Retrieval-ready.** Documents carry titles/origins/references for citations.
5. **Consistent vocabulary.** "Time complexity", "space complexity", "best/average/
   worst" are used uniformly.

### 4. Gaps

| Gap | Effect | Fix |
|---|---|---|
| No FAQ-style headings in public docs | Lower snippet capture | Add "What is…", "How do I…" sections |
| Two documentation sets (`docs/`, `documents/`) | Duplicate/competing answers | Mark `documents/` canonical |
| No canonical glossary linked everywhere | Inconsistent terms | Link [49-Glossary.md](./49-Glossary.md) |
| Complexity answers spread across files | Hard to cite | Add a single comparison table |
| No "last updated/version" on pages | Staleness | Add version headers |
| Questions embedded in TS, not indexed text | Harder external retrieval | Generate an index page |
| No screenshots/visual answers | Weaker snippets | Add images with alt text |

### 5. In-product AEO (retrieval)

The built-in assistant uses:

- Keyword scoring over a bundled corpus.
- A hashed word + trigram embedding index with IDF weighting.
- Hybrid ranking where exact matches win.
- Source objects (`title`, `origin`, `reference`) for citation.

This is a functioning AEO pipeline. Improvements:

1. Add explicit question/answer pairs to the retrieval corpus (viva bank is ideal).
2. Normalise synonyms ("Big-O" vs "complexity", "MST" vs "minimum spanning tree").
3. Include complexity tables as distinct documents.
4. Return "I don't know" when confidence is low rather than a weak match.
5. Surface the retrieved source titles in every answer (already partially done).

### 6. Answer-shaped content template

For each algorithm, ensure these headings exist and are consistent:

```markdown
## What problem does <algorithm> solve?
## How does <algorithm> work?
## Pseudocode
## C implementation
## Time complexity (best / average / worst)
## Space complexity
## Why is the complexity ...? (derivation + assumptions)
## Common mistakes
## Exam questions
## Viva questions
```

The data model already supports most of this; the public docs should mirror it.

### 7. Metadata recommendations

| Metadata | Where | Purpose |
|---|---|---|
| Product version | README, docs headers | Freshness |
| Supported VS Code version | README | Qualification |
| Toolchain requirements | README | Qualification |
| Canonical doc index | `documents/README.md` | Deduplication |
| Glossary | `documents/49-Glossary.md` | Term consistency |
| Last-updated date | Each doc | Trust |

### 8. Measurement

No AEO analytics exist. Suggested:

- Track which retrieval documents are cited most (local-only counter, opt-in).
- Track "no answer" rates in the local provider.
- Track search queries inside the library.
- Monitor GitHub/Marketplace search impressions externally.

### 9. Priority actions

| Priority | Action |
|---|---|
| P0 | Make `documents/` canonical; link from README |
| P0 | Add a single algorithm comparison table (time/space) |
| P1 | Convert viva bank into public Q&A docs |
| P1 | Add FAQ/troubleshooting headings |
| P2 | Add synonyms to retrieval |
| P2 | Add "not found" behaviour with suggestions |
| P3 | Generate an index of all questions/answers |

## Code References

| Concern | File |
|---|---|
| Retrieval | `src/core/ai/AIRetrievalService.ts` |
| Embedding index | `src/core/ai/AIEmbeddingIndex.ts` |
| Sources/citations | `src/core/ai/types/index.ts` (`AISource`) |
| Viva answers | `src/core/practicals/VivaQuestionService.ts` |
| Question explanations | `src/core/questions/*` |
| Complexity metadata | `src/core/algorithms/*` |

## Related Files

- `documents/33-SEO.md`
- `documents/35-GEO.md`
- `documents/49-Glossary.md`
- `documents/13-API-Documentation.md`

## Dependencies

Bundled corpus, retrieval implementation, public docs.

## Recommendations

Standardise answer-shaped headings, publish a canonical index, and improve retrieval's
"no answer" handling.

## Future Improvements

- A generated knowledge base page per algorithm.
- Retrieval evaluation set with expected sources.
- Local query analytics (opt-in).

## See also

- [33-SEO.md](./33-SEO.md)
- [35-GEO.md](./35-GEO.md)
- [49-Glossary.md](./49-Glossary.md)
