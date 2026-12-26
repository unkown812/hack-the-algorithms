import type { FunctionComponent } from 'react';
import type { Algorithm } from '../../core/algorithms';
import { Box, Flex, Text } from './primitives';
import { COLORS, FONT_FAMILY, FONT_LABEL, RADIUS, SPACING, STATUS_COLORS } from './Theme';

type Props = {
  algorithm: Algorithm;
  onSelect: (id: string) => void;
};

export const AlgorithmCard: FunctionComponent<Props> = ({
  algorithm,
  onSelect,
}) => {
  const difficultyColors: Record<string, string> = {
    Beginner: STATUS_COLORS.success,
    Intermediate: STATUS_COLORS.warning,
    Advanced: STATUS_COLORS.error,
  };
  const diffColor = difficultyColors[algorithm.difficulty] || COLORS.inkFaint;

  return (
    <Box
      style={{
        backgroundColor: COLORS.surfaceRaised,
        border: `1px solid ${COLORS.hairlineStrong}`,
        borderRadius: RADIUS.none,
        padding: '40px 40px 32px',
        cursor: 'pointer',
        height: '100%',
        boxSizing: 'border-box',
      } as React.CSSProperties}
      onClick={() => onSelect(algorithm.id)}
    >
      <Flex direction="column" gap={SPACING.sm} align="start">
        <Flex justify="between" align="start" gap={SPACING.md} style={{ width: '100%' }}>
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
            {algorithm.name}
          </Text>
          <Box
            style={{
              backgroundColor: diffColor + '20',
              color: diffColor,
              padding: '4px 8px',
              borderRadius: RADIUS.full,
              fontFamily: FONT_LABEL,
              fontSize: '0.75rem',
              fontWeight: 400,
              textTransform: 'uppercase',
              letterSpacing: '0.01em',
              whiteSpace: 'nowrap',
            } as React.CSSProperties}
          >
            {algorithm.difficulty}
          </Box>
        </Flex>
        <Text
          as="p"
          style={{
            fontSize: '0.875rem',
            fontWeight: 300,
            lineHeight: 1.5,
            letterSpacing: '0.01em',
            color: COLORS.inkMuted,
            margin: 0,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          } as React.CSSProperties}
        >
          {algorithm.description}
        </Text>
        <Box
          style={{
            display: 'flex',
            gap: SPACING.xs,
            marginTop: SPACING.md,
            flexWrap: 'wrap',
          } as React.CSSProperties}
        >
          {algorithm.tags.slice(0, 3).map((tag: string) => (
            <Box
              key={tag}
              style={{
                border: `1px solid ${COLORS.hairlineStrong}`,
                color: COLORS.inkFaint,
                padding: '4px 8px',
                borderRadius: RADIUS.full,
                fontFamily: FONT_LABEL,
                fontSize: '0.75rem',
                fontWeight: 400,
              } as React.CSSProperties}
            >
              {tag}
            </Box>
          ))}
        </Box>
      </Flex>
    </Box>
  );
};
