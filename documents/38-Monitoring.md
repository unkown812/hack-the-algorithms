# 38 — Monitoring

## Purpose

To document monitoring approach in the repository.

## Overview

Monitoring is limited to local test execution and in-product status surfaces; no
external monitoring platform is integrated.

## Detailed Sections

### 38.1 In-product monitoring

- Quiz/progress state persisted locally; no analytics events emitted in source.

### 38.2 Operational monitoring

- CI workflows (`ci.yml`, `test.yml`) act as build/test monitoring.

## Code References

- `.github/workflows/*.yml`, `src/core/progress/**`.

## Related Files

- [38-Monitoring.md](./38-Monitoring.md) (this file), [28-CICD.md](./28-CICD.md).

## Dependencies

- GitHub Actions.

## Recommendations

- Add release health checks.

## Future Improvements

- Usage analytics (privacy-gated).

---

**Evidence used:** `.github/workflows/*.yml`.

**Unable to determine from repository:** APM integration.

---
