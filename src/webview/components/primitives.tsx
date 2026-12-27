import { useState, type FunctionComponent } from 'react';
import { COLORS, FONT_FAMILY, FONT_LABEL } from './Theme';

type BoxProps = {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  onMouseEnter?: (e: React.MouseEvent<HTMLElement>) => void;
  onMouseLeave?: (e: React.MouseEvent<HTMLElement>) => void;
  title?: string;
  role?: string;
};

export const Box: FunctionComponent<BoxProps> = ({ children, className, style, ...rest }) => {
  const mergedStyle: React.CSSProperties = {
    display: 'block',
    ...style,
  };
  return (
    <div className={className} style={mergedStyle} {...rest}>
      {children}
    </div>
  );
};

type FlexProps = BoxProps & {
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  align?: 'start' | 'end' | 'center' | 'baseline' | 'stretch';
  justify?:
    | 'start'
    | 'end'
    | 'center'
    | 'between'
    | 'around'
    | 'evenly'
    | 'flex-start'
    | 'flex-end'
    | 'space-between'
    | 'space-around'
    | 'space-evenly';
  gap?: string;
  wrap?: 'wrap' | 'nowrap' | 'wrap-reverse';
};

export const Flex: FunctionComponent<FlexProps> = ({
  children,
  className,
  style,
  direction = 'row',
  align = 'center',
  justify = 'flex-start',
  gap,
  wrap,
  ...rest
}) => {
  const justifyMap: Record<string, string> = {
    start: 'flex-start',
    end: 'flex-end',
    between: 'space-between',
    around: 'space-around',
    evenly: 'space-evenly',
  };

  const mergedStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: direction,
    alignItems: align,
    justifyContent: justifyMap[justify] ?? justify,
    ...(gap ? { gap } : {}),
    ...(wrap ? { flexWrap: wrap } : {}),
    ...style,
  };
  return (
    <div className={className} style={mergedStyle} {...rest}>
      {children}
    </div>
  );
};

type TextProps = BoxProps & {
  as?: 'span' | 'p' | 'div' | 'h1' | 'h2' | 'h3' | 'h4';
};

export const Text: FunctionComponent<TextProps> = ({ children, className, style, as = 'div', ...rest }) => {
  const Tag = as as React.ElementType;
  const mergedStyle: React.CSSProperties = { fontFamily: FONT_FAMILY, ...style };
  return (
    <Tag className={className} style={mergedStyle} {...rest}>
      {children}
    </Tag>
  );
};

type ButtonProps = BoxProps & {
  // Retool pills: bone primary, outline, text ghost, dark/outline-light on
  // bone and sky surfaces, and a quiet raised footer pill.
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'dark' | 'outlineLight' | 'footer';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
};

export const Button: FunctionComponent<ButtonProps> = ({
  children,
  className,
  style,
  variant = 'primary',
  size = 'md',
  onClick,
  onMouseEnter,
  onMouseLeave,
  disabled,
  ...rest
}) => {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const variants: Record<string, React.CSSProperties> = {
    primary: {
      backgroundColor: hovered ? COLORS.surfaceChip : COLORS.primary,
      color: COLORS.onPrimary,
      border: '1px solid transparent',
    },
    secondary: {
      backgroundColor: hovered ? COLORS.surfaceRaised : 'transparent',
      color: COLORS.ink,
      border: `1px solid ${hovered ? COLORS.primary : COLORS.outline}`,
    },
    ghost: {
      backgroundColor: hovered ? COLORS.surfaceRaised : 'transparent',
      color: hovered ? COLORS.ink : COLORS.inkMuted,
      border: '1px solid transparent',
    },
    dark: {
      backgroundColor: COLORS.canvas,
      color: COLORS.ink,
      border: '1px solid transparent',
    },
    outlineLight: {
      backgroundColor: 'transparent',
      color: COLORS.onPrimary,
      border: `1px solid ${COLORS.outline}`,
    },
    footer: {
      backgroundColor: COLORS.surfaceRaised,
      color: COLORS.ink,
      border: '1px solid transparent',
    },
    danger: {
      backgroundColor: COLORS.error,
      color: COLORS.onPrimary,
      border: '1px solid transparent',
    },
  };

  const sizes: Record<string, React.CSSProperties> = {
    sm: { height: 32, padding: '0 12px', fontSize: '0.8125rem' },
    md: { height: 40, padding: '0 20px', fontSize: '0.8125rem' },
    lg: {
      height: 64,
      padding: '0 36px',
      fontSize: '1rem',
      fontFamily: FONT_FAMILY,
      fontWeight: 300,
      letterSpacing: '0.01em',
    },
  };

  const mergedStyle: React.CSSProperties = {
    ...variants[variant],
    ...sizes[size],
    borderRadius: '9999px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: sizes[size].fontFamily ?? FONT_LABEL,
    fontWeight: sizes[size].fontWeight ?? 400,
    letterSpacing: sizes[size].letterSpacing ?? 0,
    lineHeight: 1,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    whiteSpace: 'nowrap',
    outline: focused ? `2px solid ${COLORS.ink}` : 'none',
    outlineOffset: 2,
    opacity: disabled ? 0.45 : 1,
    ...style,
  };

  return (
    <button
      className={className}
      style={mergedStyle}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={(e) => {
        setHovered(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setHovered(false);
        onMouseLeave?.(e);
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      {...rest}
    >
      {children}
    </button>
  );
};
