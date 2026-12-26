/**
 * The design tokens of the webview, following the Retool design system in
 * DESIGN.md: warm charcoal canvas with bone doing the work of white, hairline
 * rules instead of shadows, square cells, pill controls, light (300) Saans
 * headlines and Px Grotesk labels. Saans and Px Grotesk are commercial, so
 * the stacks fall back to the spec's substitutes (Figtree/Geist, Space
 * Grotesk) and then the platform sans. Legacy key names are kept so every
 * page inherits the redesign without per-page changes.
 */
export const COLORS = {
  // Retool palette (DESIGN.md)
  primary: '#e9ebdf',
  onPrimary: '#151515',
  sendBlue: '#518dd2',
  canvas: '#151515',
  canvasLight: '#e9ebdf',
  ink: '#e9ebdf',
  inkMuted: '#cbccc4',
  inkFaint: '#b6b8af',
  inkOff: '#666a68',
  inkPlaceholder: '#989991',
  onBadge: '#f7f8f4',
  hairline: '#2e2f2d',
  hairlineStrong: '#3f3f3d',
  hairlineWarm: '#433e38',
  outline: '#8b867f',
  surfaceRaised: '#242424',
  surfaceInset: '#0e0e0e',
  surfaceField: '#232322',
  surfaceChip: '#ced0c6',
  surfaceSearch: '#f7f8f4',
  surfaceSky: '#d8e6f3',
  badgeGreen: '#0e352c',
  tagBlack: '#000000',
  lineTan: '#c8bfb5',
  // Legacy aliases mapped onto the Retool palette
  background: '#151515',
  surface: '#242424',
  surfaceElevated: '#232322',
  border: '#3f3f3d',
  textPrimary: '#e9ebdf',
  textSecondary: '#cbccc4',
  textMuted: '#b6b8af',
  accent: '#e9ebdf',
  accentHover: '#ced0c6',
  success: '#a8c3a0',
  warning: '#e6c98f',
  error: '#e2a48f',
  overlay: 'rgba(21, 21, 21, 0.9)',
} as const;

/**
 * Status colours as pale washes (the spec's media tints) so state reads on
 * charcoal without a second saturated control beside the bone pills. Alpha
 * compositing (`colour + '40'`) needs concrete hex values.
 */
export const STATUS_COLORS = {
  accent: '#e9ebdf',
  success: '#a8c3a0',
  warning: '#e6c98f',
  error: '#e2a48f',
} as const;

export const SPACING = {
  xxs: '4px',
  xs: '8px',
  sm: '12px',
  md: '16px',
  lg: '24px',
  xl: '40px',
  '2xl': '3rem',
} as const;

export const RADIUS = {
  none: '0px',
  xs: '4px',
  sm: '6px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  prompt: '20px',
  full: '9999px',
} as const;

export const TYPOGRAPHY = {
  display: {
    fontSize: 'clamp(2rem, 4vw + 1rem, 4.3rem)',
    fontWeight: 300,
    letterSpacing: '-0.022em',
    lineHeight: '1.05',
  },
  h1: {
    fontSize: 'clamp(1.75rem, 3vw + 1rem, 2.81rem)',
    fontWeight: 300,
    letterSpacing: '-0.01em',
    lineHeight: '1.05',
  },
  h2: {
    fontSize: '1.75rem',
    fontWeight: 300,
    letterSpacing: '-0.01em',
    lineHeight: '1.05',
  },
  h3: {
    fontSize: '1.375rem',
    fontWeight: 380,
    letterSpacing: '-0.01em',
    lineHeight: '1.2',
  },
  h4: {
    fontSize: '1.125rem',
    fontWeight: 380,
    letterSpacing: '0.012em',
    lineHeight: '1.5',
  },
  body: {
    fontSize: '1rem',
    fontWeight: 300,
    letterSpacing: '0.01em',
    lineHeight: '1.5',
  },
  small: {
    fontSize: '0.875rem',
    fontWeight: 300,
    letterSpacing: '0.01em',
    lineHeight: '1.5',
  },
  label: {
    fontSize: '0.75rem',
    fontWeight: 400,
    letterSpacing: '0.01em',
    lineHeight: '1.2',
  },
} as const;

/** Elevation is drawn with hairlines; only the prompt box carries a shadow. */
export const SHADOWS = {
  sm: 'none',
  md: 'none',
  lg: '0 68px 116px rgba(0, 0, 0, 0.35)',
} as const;

export const FONT_FAMILY =
  '"Saans", "Figtree", "Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

export const FONT_LABEL =
  '"Px Grotesk", "Space Grotesk", "Figtree", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
