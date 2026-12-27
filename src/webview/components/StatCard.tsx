import type { FunctionComponent } from 'react';
import { Box, Text } from './primitives';
import { COLORS, FONT_FAMILY, FONT_LABEL, RADIUS } from './Theme';

type Props = {
  label: string;
  value: string | number;
  subtitle?: string;
};

export const StatCard: FunctionComponent<Props> = ({
  label,
  value,
  subtitle,
}) => {
  return (
    <Box
      style={{
        backgroundColor: COLORS.surfaceRaised,
        border: `1px solid ${COLORS.hairlineStrong}`,
        borderRadius: RADIUS.none,
        padding: 40,
      } as React.CSSProperties}
    >
      <Text
        as="p"
        style={{
          fontFamily: FONT_LABEL,
          fontSize: '0.75rem',
          fontWeight: 400,
          lineHeight: 1.2,
          letterSpacing: '0.01em',
          textTransform: 'uppercase',
          color: COLORS.inkFaint,
          margin: 0,
        } as React.CSSProperties}
      >
        {label}
      </Text>
      <Text
        as="p"
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: '1.75rem',
          fontWeight: 300,
          letterSpacing: '-0.01em',
          lineHeight: 1.05,
          color: COLORS.ink,
          margin: '12px 0 0 0',
        } as React.CSSProperties}
      >
        {value}
      </Text>
      {subtitle && (
        <Text
          as="p"
          style={{
            fontSize: '0.875rem',
            fontWeight: 300,
            lineHeight: 1.5,
            color: COLORS.inkMuted,
            margin: '8px 0 0 0',
          } as React.CSSProperties}
        >
          {subtitle}
        </Text>
      )}
    </Box>
  );
};
