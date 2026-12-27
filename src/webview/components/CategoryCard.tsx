import type { FunctionComponent } from 'react';
import { Box, Flex, Text } from './primitives';
import { COLORS, FONT_FAMILY, FONT_LABEL, RADIUS, SPACING } from './Theme';

type Props = {
  id: string;
  name: string;
  description: string;
  algorithmCount: number;
  onClick: () => void;
};

export const CategoryCard: FunctionComponent<Props> = ({
  name,
  description,
  algorithmCount,
  onClick,
}) => {
  return (
    <Box
      style={{
        backgroundColor: COLORS.surfaceRaised,
        border: `1px solid ${COLORS.hairlineStrong}`,
        borderRadius: RADIUS.none,
        padding: '40px 40px 32px',
        cursor: 'pointer',
      } as React.CSSProperties}
      onClick={onClick}
    >
      <Flex justify="between" align="start" gap={SPACING.md}>
        <Box>
          <Text
            as="h3"
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: '1.375rem',
              fontWeight: 380,
              letterSpacing: '-0.01em',
              lineHeight: 1.2,
              color: COLORS.ink,
              margin: 0,
            } as React.CSSProperties}
          >
            {name}
          </Text>
          <Text
            as="p"
            style={{
              fontSize: '0.875rem',
              fontWeight: 300,
              lineHeight: 1.5,
              letterSpacing: '0.01em',
              color: COLORS.inkMuted,
              margin: '8px 0 0 0',
            } as React.CSSProperties}
          >
            {description}
          </Text>
        </Box>
        <Box
          style={{
            backgroundColor: COLORS.primary,
            color: COLORS.onPrimary,
            padding: '4px 10px',
            borderRadius: RADIUS.full,
            fontFamily: FONT_LABEL,
            fontSize: '0.8125rem',
            fontWeight: 400,
            whiteSpace: 'nowrap',
          } as React.CSSProperties}
        >
          {algorithmCount}
        </Box>
      </Flex>
    </Box>
  );
};
