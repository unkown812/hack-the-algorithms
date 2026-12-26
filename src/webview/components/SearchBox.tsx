import { useState, type FunctionComponent } from 'react';
import { Search } from 'lucide-react';
import { Box } from './primitives';
import { COLORS, FONT_FAMILY, RADIUS } from './Theme';

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  /** Light fields sit on the sky library header; dark fields on charcoal. */
  tone?: 'dark' | 'light';
};

export const SearchBox: FunctionComponent<Props> = ({
  value,
  onChange,
  placeholder = 'Search algorithms...',
  tone = 'dark',
}) => {
  const [focused, setFocused] = useState(false);
  const light = tone === 'light';

  return (
    <Box
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: light ? 480 : 400,
      } as React.CSSProperties}
    >
      <Search
        size={16}
        color={COLORS.inkPlaceholder}
        style={{
          position: 'absolute',
          left: 12,
          top: '50%',
          transform: 'translateY(-50%)',
          pointerEvents: 'none',
        }}
      />
      <input
        type="text"
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange((e.target as HTMLInputElement).value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        style={{
          width: '100%',
          boxSizing: 'border-box',
          height: light ? 64 : 40,
          padding: light ? '0 44px 0 40px' : '7px 12px 7px 36px',
          backgroundColor: light ? COLORS.surfaceSearch : COLORS.surfaceField,
          border: `1px solid ${focused ? (light ? COLORS.onPrimary : COLORS.ink) : light ? 'transparent' : COLORS.hairlineStrong}`,
          borderRadius: light ? RADIUS.xs : RADIUS.sm,
          color: light ? COLORS.onPrimary : COLORS.ink,
          fontSize: light ? '1.125rem' : '1rem',
          fontWeight: light ? 380 : 300,
          fontFamily: FONT_FAMILY,
          outline: 'none',
          caretColor: light ? COLORS.onPrimary : COLORS.ink,
        } as React.CSSProperties}
      />
    </Box>
  );
};
