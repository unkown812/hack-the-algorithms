# 32 — Accessibility

## Purpose

Assess the accessibility of the webview and extension UI against common WCAG 2.2 AA
concerns, record what is implemented, and list concrete gaps. No formal audit or
assistive-technology testing is present in the repository; this is a code-based review.

## Overview

The UI uses native HTML elements for actions, a navigational landmark, and VS Code theme
tokens for colour. However, it lacks automated accessibility tests, focus management
between views, text alternatives for charts, and comprehensive labelling of custom
controls.

## Detailed sections

### 1. Implemented accessibility features

| Feature | Location | Notes |
|---|---|---|
| Navigation landmark | `AppHeader` | `role="navigation"`, `aria-label="Main learning modules"` |
| Current page state | `AppHeader` | `aria-current="page"` on active item |
| Native buttons | `primitives.tsx` `Button` | Real `<button>`, disabled state |
| Icon button label | AI conversation delete | Explicit `aria-label` (Phase 8) |
| Theme-aware colours | `components/Theme.ts` | `--vscode-*` tokens with fallbacks |
| Semantic headings | Pages use `Typography`/`Text as="h1..h4"` | Mixed consistency |
| Keyboard-editable code | `CodeEditor` | Textarea-based, tab-focusable |
| Visible focus (browser default) | Buttons/inputs | No custom focus ring removed |

### 2. WCAG-oriented assessment

| Criterion | Status | Evidence/gap |
|---|---|---|
| 1.1.1 Non-text content | Partial | SVG array/charts have no text alternative |
| 1.3.1 Info and relationships | Partial | Some visual structure is divs without semantics |
| 1.3.2 Meaningful sequence | Likely | DOM order follows visual order |
| 1.4.1 Use of colour | Partial | States use colour + labels in some places; not all |
| 1.4.3 Contrast (minimum) | Unknown | Tokens inherit VS Code themes; hardcoded greys may fail |
| 1.4.4 Resize text | Partial | Rem-based typography; fixed-size SVG |
| 1.4.10 Reflow | Partial | No media queries; horizontal scroll at narrow widths |
| 1.4.11 Non-text contrast | Unknown | Chart colours not audited |
| 1.4.13 Content on hover/focus | Partial | Hover cards not comprehensively implemented |
| 2.1.1 Keyboard | Partial | Breakpoint gutter likely pointer-only |
| 2.1.2 No keyboard trap | Likely | Textarea focus is escapable |
| 2.4.1 Bypass blocks | Missing | No skip link |
| 2.4.3 Focus order | Partial | No focus management on view change |
| 2.4.6 Headings/labels | Partial | Inconsistent heading levels |
| 2.4.7 Focus visible | Likely | Browser/VS Code default |
| 3.2.2 On input | Likely | No surprising submissions |
| 3.3.1 Error identification | Good | Validation/error messages exist |
| 3.3.2 Labels/instructions | Partial | Some inputs rely on placeholders |
| 4.1.2 Name/role/value | Partial | Custom div controls need roles |
| 4.1.3 Status messages | Partial | Async status not announced via live regions |
| 2.3.1 Three flashes | Compliant | No flashing content |
| 2.2.2 Pause/stop/hide | Partial | Playback can pause; other animations not configurable |

### 3. Keyboard and focus

**Works today:**

- Header navigation is tab-reachable and activatable with Enter/Space.
- Buttons and form fields are native.
- The code editor accepts keyboard input.

**Gaps:**

- No skip-to-content link.
- No focus transfer when `view` changes; focus can remain on a removed element.
- Breakpoint toggling in `CodeEditor` appears pointer-driven; no documented keyboard
  alternative.
- Step timeline selection semantics are unclear without roles.
- Modal-like surfaces (if any) do not implement focus trapping.
- No documented keyboard shortcuts beyond VS Code defaults.

### 4. Screen-reader semantics

| Component | Risk |
|---|---|
| `ArrayRenderer` | Bars convey values/states visually only |
| Charts (`ComplexityChart`, `GrowthChart`, etc.) | No accessible summary/table fallback |
| `StepTimeline` | List semantics not explicit |
| `CodeEditor` overlay | Syntax highlight layer may duplicate text for AT |
| `AIMarkdown` | Link/code semantics depend on renderer |
| Status changes (compile/run/AI) | No `aria-live` region |

### 5. Colour and contrast

- Surfaces use `--vscode-*` variables, so they follow theme contrast.
- Status colours (`#22c55e`, `#f59e0b`, `#ef4444`) and some text colours are hardcoded.
- `COLORS.textSecondary` falls back to `--vscode-editor-foreground` (same as primary) in
  themes that define it, reducing hierarchy but not contrast.
- No contrast audit exists for light themes.

**Recommendation:** run an automated contrast check over both themes and replace
hardcoded colours with tokens or documented accessible values.

### 6. Motion

- Visualizer auto-advance is time-based and can be paused.
- CSS transitions exist but no reduced-motion media query.
- No flashing content.

**Recommendation:** honour `prefers-reduced-motion` and provide a "step only" default
for users who request reduced motion.

### 7. Responsive and zoom

- Layout uses flex wrap; no breakpoints.
- Tables and the code editor may overflow horizontally.
- Text uses rem units, so browser zoom should scale.
- VS Code webview zoom is user-controlled.

### 8. Accessibility testing status

| Test type | Status |
|---|---|
| Automated (axe/jest-axe) | None |
| Keyboard-only walkthrough | Not recorded |
| Screen-reader testing | Not recorded |
| Contrast audit | Not recorded |
| Reduced-motion check | Not recorded |
| Zoom/reflow check | Not recorded |

### 9. Prioritised remediation plan

| Priority | Action | Effort |
|---|---|---|
| P0 | Add focus management on view change and a skip link | S |
| P0 | Add `aria-live` for compile/run/AI status | S |
| P1 | Add text alternatives/summary tables for charts and array | M |
| P1 | Ensure all inputs have visible labels | S |
| P1 | Audit contrast in light and dark themes | M |
| P2 | Keyboard alternative for breakpoints | M |
| P2 | Honour reduced motion | S |
| P2 | Add automated accessibility smoke tests | M |
| P3 | Full WCAG 2.2 AA audit with assistive tech | L |

### 10. Accessibility acceptance criteria (proposed)

1. Every interactive control is reachable and operable by keyboard.
2. Every view has one `h1` and a logical heading order.
3. Focus moves to the new view's heading after navigation.
4. All images/charts have an accessible name or adjacent text summary.
5. Status updates are announced.
6. Text meets 4.5:1 contrast; non-text UI meets 3:1.
7. No content is lost at 200% zoom / 320 CSS px width.
8. Reduced-motion preference disables auto-play.

## Code References

| Concern | File |
|---|---|
| Header landmark/aria-current | `src/webview/components/AppHeader.tsx` |
| Button primitive | `src/webview/components/primitives.tsx` |
| Tokens/contrast | `src/webview/components/Theme.ts` |
| Code editor | `src/webview/components/playground/CodeEditor.tsx` |
| Timeline | `src/webview/components/visualization/StepTimeline.tsx` |
| Charts | `src/webview/components/complexity/*` |
| AI delete label | `src/webview/components/ai/AIMessage.tsx` |
| Playback motion | `src/webview/hooks/useVisualization.ts` |

## Related Files

- `documents/10-Frontend-Architecture.md`
- `documents/22-Component-Documentation.md`
- `documents/40-Manual-Test-Cases.md`

## Dependencies

VS Code theme variables, browser accessibility APIs.

## Recommendations

Implement the P0/P1 items before a stable public release and add automated checks.

## Future Improvements

- Full WCAG 2.2 AA conformance report.
- Accessible data-table alternatives for all charts.
- High-contrast theme verification.

## See also

- [22-Component-Documentation.md](./22-Component-Documentation.md)
- [32-Accessibility.md](./32-Accessibility.md)
- [43-Known-Issues.md](./43-Known-Issues.md)
