# 33 — SEO

## Purpose

Assess discoverability for a product that is distributed through the VS Code
Marketplace rather than a website. Traditional search-engine optimisation does not
apply; this document maps the equivalent levers and records the current metadata.

## Overview

There is **no website, no web app and no public HTTP endpoint** in the repository.
"SEO" therefore means:

1. Marketplace search ranking and listing quality.
2. Repository discoverability (GitHub search).
3. Documentation discoverability for users and search engines that index GitHub.

## Detailed sections

### 1. Marketplace metadata

From `package.json`:

| Field | Value | Assessment |
|---|---|---|
| `name` | `hack-the-algorithms` | Generic; not matching the product name |
| `displayName` | `Hack The Algorithms` | Catchy but does not mention DAA explicitly |
| `description` | "An interactive algorithm learning and visualization companion for Visual Studio Code." | Clear, keyword-rich |
| `categories` | Education, Visualization, Programming Languages | Appropriate |
| `keywords` | DAA, Algorithms, Data Structures, Algorithm Visualization, Complexity Analysis, Computer Science, C Programming, Learning | Strong keyword coverage |
| `icon` | `media/icon.png` | Present |
| `repository`, `bugs`, `homepage` | GitHub links | Present |
| `license` | MIT | Present |
| `publisher` | `ukown812` | Single publisher |
| `version` | `0.6.4` | Pre-1.0 |

### 2. Marketplace ranking factors

| Factor | Status | Recommendation |
|---|---|---|
| Keyword relevance | Good | Add "DAA practical", "viva", "GCC", "GDB", "exam" |
| Install count | Unknown | Not in repo |
| Ratings | Unknown | Not in repo |
| Update recency | Recent (2026-11-22) | Maintain cadence |
| README quality | High (long feature list) | Add screenshots/GIFs |
| Icon quality | Present | Verify at small sizes |
| Unique value | Strong | Lead with "visualise + compile + analyse + practise offline" |
| Category fit | Good | Keep Education first |

### 3. Listing content strengths

- README explains every phase with concrete features.
- Data-classification table builds trust.
- Safety note about execution is present.
- Ten C practicals provide substantial textual content for indexing.

### 4. Listing content gaps

| Gap | Impact | Fix |
|---|---|---|
| No screenshots | Lower conversion | Add 3–5 images (dashboard, visualiser, playground, practice, AI) |
| No demo GIF/video | Lower conversion | Add a 20–30 s loop |
| No quick-start section at the top | Users bounce | Move install + first action above features |
| No "requirements" block | Toolchain confusion | State GCC/GDB and desktop-only clearly |
| No comparison/positioning | Harder discovery | Explain how it differs from visualisers/judges |
| Name mismatch | Brand confusion | Consider aligning `name`/`displayName` at 1.0 |
| No changelog link near top | Trust | Link `CHANGELOG.md` |

### 5. Repository discoverability

| Element | Status | Recommendation |
|---|---|---|
| Repo description | Not in repo metadata | Set a keyword-rich GitHub description |
| Topics | Not in repo | Add `vscode-extension`, `algorithms`, `education`, `visualization`, `daa` |
| README badges | None | Add build/version/licence badges |
| Licence | MIT | Good |
| Issue templates | None | Add bug/feature templates |
| CONTRIBUTING | `documents/47-Contribution-Guide.md` | Link from README |
| Docs folder | `docs/` + `documents/` | Link both clearly |

### 6. Documentation SEO

The repository's Markdown can be indexed by GitHub and search engines. To improve:

1. Use descriptive H1/H2 headings (this suite does).
2. Use stable file names and cross-links.
3. Avoid duplicate competing pages (there are now two doc sets; `documents/` should be
   canonical).
4. Add a documentation index (`documents/README.md` — present).
5. Keep headings question-shaped where users search ("How do I debug C?", "Why are my
   counts different?").

### 7. Structured data / rich results

Not applicable to VS Code Marketplace. If a website is later added:

- `SoftwareApplication` schema with `applicationCategory: EducationalApplication`.
- `FAQPage` for troubleshooting.
- `HowTo` for onboarding.
- `BreadcrumbList` for docs.

None of this exists because no site exists.

### 8. Internationalisation (SEO-adjacent)

- UI strings are English-only and inline.
- No i18n framework or locale files.
- Marketplace listing is English.
- Recommendation: extract strings before claiming international reach.

### 9. Measurement

No analytics or Marketplace API integration exists in the repository. Track manually:

- Marketplace installs/ratings (publisher dashboard).
- GitHub stars/issues/clones.
- Search terms via Marketplace insights (if available).

### 10. Priority actions

| Priority | Action |
|---|---|
| P0 | Add screenshots and a short demo GIF to README/Marketplace |
| P0 | Add a top "Install / Requirements / Quick start" block |
| P1 | Add GitHub topics and a keyword-rich repository description |
| P1 | Align product naming (`Hack The Algorithms` vs `DAA Learning Companion`) |
| P2 | Add badges and issue templates |
| P2 | Consolidate documentation to avoid competing pages |
| P3 | Consider a landing page with structured data |

## Code References

- `package.json` (`name`, `displayName`, `description`, `keywords`, `categories`,
  `icon`, `repository`, `bugs`, `homepage`).
- `README.md`.
- `CHANGELOG.md`.
- `LICENSE`.

## Related Files

- `documents/34-AEO.md`
- `documents/35-GEO.md`
- `documents/02-Executive-Summary.md`

## Dependencies

VS Code Marketplace listing, GitHub repository metadata. No web hosting.

## Recommendations

Treat the Marketplace listing as the "homepage": optimise title, first screen, visuals
and requirements. Add repository topics for developer discovery.

## Future Improvements

- Product website with structured data.
- Marketplace A/B testing of description and icon.
- Localised listings for major languages.

## See also

- [34-AEO.md](./34-AEO.md)
- [35-GEO.md](./35-GEO.md)
- [50-Changelog-Summary.md](./50-Changelog-Summary.md)
