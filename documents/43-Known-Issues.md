# 43 — Known Issues

## Purpose

To list known issues and discrepancies identified during repository analysis.

## Overview

Issues are evidence-based and derived from source inspection.

## Detailed Sections

### 43.1 Discrepancies

| Issue | Finding | Evidence |
|---|---|---|
| Repository identifier casing | `package.json` repository URL uses `ukown812/...`, git remote uses `unkown812/...` | `package.json`, `git remote -v` |
| Stale documentation folder | `docs/documents/` contains a prior generated suite | `docs/documents/` |

### 43.2 Technical limitations

- Timeout is not a sandbox for executed C programs (documented, Phase 5).
- Benchmark timings describe instrumented TypeScript execution, not native C output.

### 43.3 Quality gaps

- Unused declared dependencies (d3, recharts, lucide-react, tailwindcss).
- Duplicate Theme modules and ESLint configs.

## Code References

- `package.json`, `git remote -v`, `src/webview/Theme.ts`, `src/webview/components/Theme.ts`, `eslint.config.mjs`.

## Related Files

- [43-Known-Issues.md](./43-Known-Issues.md) (this file), [42-Technical-Debt.md](./42-Technical-Debt.md).

## Dependencies

- None.

## Recommendations

- Resolve identifier casing before marketplace publish of next release.

## Future Improvements

- Automated consistency checks.

---

**Evidence used:** `package.json`, `git remote -v`, `docs/documents/`, source scan.

**Unable to determine from repository:** issue tracker contents.
