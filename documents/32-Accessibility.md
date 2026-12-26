# 32 — Accessibility

## Purpose

To document the accessibility posture of the webview UI.

## Overview

The webview implements accessibility through VS Code theme tokens, ARIA
landmarks and keyboard-operable controls.

## Detailed Sections

### 32.1 Design tokens and theming

- Surfaces expressed via `--vscode-*` CSS custom properties with fallback
  palettes (`src/webview/components/Theme.ts`).
- `color-scheme` meta set to `light dark` by the host (`getWebviewContent`).

### 32.2 Phase 8 accessibility remediation

- Navigation landmark (`role="navigation"`) and `aria-current` on the active
  navigation entry (`AppHeader`).
- Explicit `aria-label` on the conversation-delete button.

### 32.3 Areas requiring validation

- Color contrast ratios for custom fallback palettes.
- Screen-reader announcements for playback state changes.

## Code References

- `src/webview/components/Theme.ts`, `src/webview/components/AppHeader.tsx`,
  `src/extension/commands/index.ts`.

## Related Files

- [32-Accessibility.md](./32-Accessibility.md) (this file), [10-Frontend-Architecture.md](./10-Frontend-Architecture.md).

## Dependencies

- VS Code theme API.

## Recommendations

- Add automated axe-based checks to the test suite.

## Future Improvements

- Screen-reader live regions for AI streaming updates.

---

**Evidence used:** `src/webview/components/AppHeader.tsx`, `src/webview/components/Theme.ts`, `CHANGELOG.md`.

**Unable to determine from repository:** WCAG conformance audit results.
