# 10 — Frontend Architecture

## Purpose

To document the React frontend architecture of the webview.

## Overview

The frontend is a single React application (`App.tsx`) with a local view state
machine and design tokens.

## Detailed Sections

### 10.1 State management

- Local `useState` in `App` for algorithms, view, selected algorithm, quiz config,
  library category, editor request.
- Custom hooks: `useAI`, `usePlayback`, `usePractice`, `useVisualization`.
- No external state library or global store (as of v0.6.4).

### 10.2 Design system

- `src/webview/components/Theme.ts` tokens: `COLORS`, `STATUS_COLORS`, `SPACING`,
  `RADIUS`, `TYPOGRAPHY`, `SHADOWS`, `FONT_FAMILY`; surfaces via `--vscode-*`
  variables with fallback palettes; light/dark theme support.

### 10.3 Styling approach

Inline styles (design tokens) primarily; minimal `className` usage; webview CSS
reset injected by host (`getWebviewContent` in `src/extension/commands/index.ts`).

### 10.4 Component inventory

- 15 pages, 51 components (visualization, complexity, playground, debugging,
  execution, testing, practice, quizzes, challenges, practicals, progress, AI).

```mermaid
flowchart TD
    D["Dashboard"] --> L["Library"]
```

## Code References

- `src/webview/App.tsx`, `src/webview/components/Theme.ts`,
  `src/webview/components/primitives.tsx`, `src/webview/hooks/*`.

## Related Files

- [09-Application-Architecture.md](./09-Application-Architecture.md),
  [22-Component-Documentation.md](./22-Component-Documentation.md),
  [32-Accessibility.md](./32-Accessibility.md).

## Dependencies

- React 18.3, design tokens.

## Recommendations

- Adopt a consistent design-token pipeline.

## Future Improvements

- Migrate to CSS modules / Tailwind if token proliferation continues.

---

**Evidence used:** `src/webview/App.tsx`, `src/webview/components/Theme.ts`.

**Unable to determine from repository:** formal design-system documentation beyond
tokens.
