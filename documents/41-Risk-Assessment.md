# 41 — Risk Assessment

## Purpose

To catalogue risks identified during repository analysis.

## Overview

Risk categories: technical, security, operational, product.

## Detailed Sections

### 41.1 Technical risks

- Local toolchain dependency (GCC/GDB availability).
- Stringly-typed message protocol fragility.

### 41.2 Security risks

- Consent bypass risk if settings change.
- AI provider data handling.

### 41.3 Operational risks

- Timeout ≠ sandbox (documented limitation).

### 41.4 Product risks

- Offline-first constraints limiting provider features.

## Code References

- `src/core/ai/AIContextBuilder.ts`, `src/core/compiler/**`, `src/core/execution/**`.

## Related Files

- [41-Risk-Assessment.md](./41-Risk-Assessment.md) (this file), [29-Security.md](./29-Security.md).

## Dependencies

- Local toolchain.

## Recommendations

- Maintain risk register.

## Future Improvements

- Formal threat model.

---

**Evidence used:** source analysis.

**Unable to determine from repository:** risk appetite or SLAs.

---
