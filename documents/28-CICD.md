# 28 — CI/CD

## Purpose

To describe the continuous integration and delivery pipelines.

## Overview

Three workflows exist in `.github/workflows/`.

## Detailed Sections

### 28.1 CI (`ci.yml`)

On push/PR to `master`/`main`: checkout, Node 22 + npm cache, `npm ci`, `npm run check-types`, `npm run lint`, `npm run compile`, `npm run test`.

### 28.2 Test (`test.yml`)

Same pipeline plus VSIX packaging validation (`vsce package --no-dependencies -o dist/daa-learning-companion-validation.vsix`).

### 28.3 Release (`release.yml`)

Validate then publish jobs; publish conditional on release event and GitHub
environment `marketplace`.

```mermaid
flowchart TD
    PR["Pull Request"] --> CI["CI Pipeline"]
    PUSH["Push"] --> CI
    CI --> TEST["Unit Tests"]
    CI --> COMPILE["Compile"]
```

## Code References

- `.github/workflows/ci.yml`, `.github/workflows/test.yml`, `.github/workflows/release.yml`.

## Related Files

- [27-Deployment-Guide.md](./27-Deployment-Guide.md).

## Dependencies

- GitHub Actions, Node 22.

## Recommendations

- Add security scanning (CodeQL, dependency review).

## Future Improvements

- Nightly build smoke tests.

---

**Evidence used:** `.github/workflows/ci.yml`, `test.yml`, `release.yml`.

---

**Unable to determine from repository:** release approval SLAs.
