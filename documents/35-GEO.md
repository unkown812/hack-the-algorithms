# 35 — GEO (Generative Engine Optimization)

## Purpose

Assess how well the product and its corpus are positioned to be represented accurately
by generative engines (LLM-based assistants and agents), and how the product itself uses
generative models responsibly. GEO here has two directions: **being represented** and
**representing knowledge**.

## Overview

The extension is both a consumer of generative models and a producer of a verified
corpus. Its differentiator for GEO is **grounding**: local retrieval, source citations,
a validator, and content that is compiled and tested. The main risks are stale public
documentation, duplicate doc sets, and claims that are hard for an external model to
verify.

## Detailed sections

### 1. Two directions of GEO

```mermaid
flowchart LR
  subgraph Outbound
    P[Product/corpus] --> M[External models]
    M --> U[User perception]
  end
  subgraph Inbound
    M2[External/generative model] --> P2[Assistant answers]
    P2 --> V[Validator + sources]
    V --> U2[User]
  end
```

### 2. Being represented accurately

| Factor | Status | Recommendation |
|---|---|---|
| Canonical product name | Two names in use | Declare one canonical name + alias |
| Canonical feature list | README + CHANGELOG | Keep README authoritative |
| Versioned docs | This suite has a version header | Add to all public docs |
| Verifiable claims | Strong (tests, code) | Link tests/evidence |
| Machine-readable metadata | `package.json` | Add repository topics |
| Duplicate sources | `docs/` + `documents/` | Mark canonical and deprecate |
| Stable URLs/filenames | Numbered docs | Avoid renames |
| Licence clarity | MIT | Good |
| Limitations disclosed | Security/README | Good; keep prominent |

### 3. Unique, citable facts

Generative engines favour specific, checkable statements. The repository supports:

| Fact type | Example |
|---|---|
| Counts | 7 algorithms, 79 questions, 23 challenges, 27 viva |
| Version | 0.6.4, VS Code ^1.85.0 |
| Architecture | host + webview, postMessage |
| Data separation | theoretical/instrumented/estimated/measured |
| Safety | timeout is not a sandbox |
| Provider defaults | local, no key |

These should appear consistently across README, docs and listing.

### 4. Inbound generative quality

The assistant's grounding pipeline:

1. Retrieval over verified material.
2. Explicit context selection.
3. System prompt with mode/task instructions.
4. Response validator for fabricated claims.
5. Source list in answers.

Strengths:

- Offline default avoids external hallucination surfaces.
- Sources make answers auditable.
- Validator targets the highest-risk fabrication (claiming execution/measurement).

Weaknesses:

- Validator is heuristic.
- Retrieval can return weak matches.
- No confidence score or "insufficient evidence" path.
- Generated questions still require human review (correct, but adds friction).

### 5. Prompt and corpus hygiene

| Practice | Status |
|---|---|
| System prompt defines role and constraints | Yes (`tutor.prompt.ts`) |
| Mode-specific instructions | Yes |
| Context budget enforced | Yes |
| Secrets excluded from prompts | Yes |
| Retrieved content treated as data, not instructions | Partially (no explicit delimiter policy documented) |
| Citations required | Sources returned |
| Refusal/uncertainty guidance | Not explicit |
| Evaluation set for groundedness | Not present |

**Recommendation:** explicitly delimit retrieved content and instruct the model to treat
it as reference data, reducing prompt-injection risk from corpus text or attached code.

### 6. Generative engine risks

| Risk | Impact | Mitigation |
|---|---|---|
| External model describes stale features | Misrepresentation | Canonical versioned docs |
| Model invents benchmark numbers | Misinformation | State data classes; link to methodology |
| Model conflates C timings with TS timings | Wrong conclusions | Repeat the disclaimer |
| Prompt injection via attached code | Unsafe output | Delimit context; validator |
| Duplicate docs cited inconsistently | Confusion | Single canonical index |
| Generated questions mistaken for verified | Trust | Explicit draft/review labelling |
| Overclaiming "AI-powered" without privacy nuance | Trust | Lead with offline/grounded |

### 7. GEO content patterns to adopt

1. **Definition blocks** — "X is …" at the top of each algorithm page.
2. **Comparison tables** — one canonical time/space table.
3. **Methodology boxes** — how counts/timings were produced.
4. **Limitations boxes** — what the product does not do.
5. **Version/date stamps** — every doc.
6. **Evidence links** — test files and source paths.
7. **Stable anchors** — avoid renaming headings.
8. **Glossary** — one definition per term.

### 8. Measuring GEO

No external measurement exists. Practical proxies:

- Citation frequency of repository URLs in external answers (manual sampling).
- In-product retrieval hit rate and "no answer" rate (local, opt-in).
- Support questions indicating misunderstanding.
- Marketplace/GitHub referral traffic (if a site exists later).

### 9. Priority actions

| Priority | Action |
|---|---|
| P0 | Declare canonical product name and doc set |
| P0 | Add methodology + limitations boxes to public algorithm content |
| P1 | Add explicit "insufficient evidence" behaviour |
| P1 | Delimit retrieved context in prompts |
| P2 | Build a groundedness evaluation set |
| P2 | Publish a canonical comparison table |
| P3 | Monitor external representation quarterly |

## Code References

| Concern | File |
|---|---|
| System prompt | `src/core/ai/prompts/system/tutor.prompt.ts` |
| Retrieval | `src/core/ai/AIRetrievalService.ts` |
| Validator | `src/core/ai/AIResponseValidator.ts` |
| Sources | `src/core/ai/types/index.ts` |
| Context builder | `src/core/ai/AIContextBuilder.ts` |
| Data-class docs | `README.md`, `docs/ARCHITECTURE.md` |

## Related Files

- `documents/34-AEO.md`
- `documents/29-Security.md`
- `documents/49-Glossary.md`
- `documents/50-Changelog-Summary.md`

## Dependencies

Bundled corpus, prompt design, retrieval and validation.

## Recommendations

Treat grounding as a product feature: explicit uncertainty, delimited context, canonical
facts and versioned documentation.

## Future Improvements

- Confidence scoring for retrieval.
- Groundedness evaluation harness.
- Machine-readable fact sheet (`product.json`) for external consumption.

## See also

- [34-AEO.md](./34-AEO.md)
- [33-SEO.md](./33-SEO.md)
- [29-Security.md](./29-Security.md)
