import type { FunctionComponent } from 'react';
import { Box, Flex, Text, Button } from './primitives';
import { COLORS, FONT_FAMILY, FONT_LABEL } from './Theme';

export type AppHeaderItem = {
  id: string;
  label: string;
};

/** Stepped mark drawn from three bone bars, as in the Retool top-nav. */
const BrandMark: FunctionComponent = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
    <rect x="0" y="15" width="6" height="6" fill={COLORS.primary} />
    <rect x="8" y="8" width="6" height="13" fill={COLORS.primary} />
    <rect x="16" y="0" width="6" height="21" fill={COLORS.primary} />
  </svg>
);

type AppHeaderProps = {
  items: AppHeaderItem[];
  current: string;
  onNavigate: (_id: string) => void;
};

/**
 * The unified top navigation of the webview, built to the Retool top-nav:
 * a 40px announcement gradient strip with two tags at the left margin, then
 * an 80px charcoal bar with the stepped mark, text nav links (the active one
 * marked by an underscore), on the canvas hairline.
 */
export const AppHeader: FunctionComponent<AppHeaderProps> = ({
  items,
  current,
  onNavigate,
}) => {
  const library = items.find((item) => item.id === 'library') ?? items[0];

  return (
    <Box style={{ position: 'sticky', top: 0, zIndex: 10 } as React.CSSProperties}>
      <Box
        style={{
          minHeight: 40,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '0 20px',
          background:
            'linear-gradient(90deg, #7c4234 0%, #2e3d5c 48%, #46304e 100%)',
        } as React.CSSProperties}
      >
        <Box
          style={{
            backgroundColor: COLORS.primary,
            color: COLORS.onPrimary,
            borderRadius: 36,
            padding: '2px 8px',
            height: 19,
            display: 'flex',
            alignItems: 'center',
            fontFamily: FONT_LABEL,
            fontSize: '0.75rem',
            lineHeight: 1.2,
            whiteSpace: 'nowrap',
          } as React.CSSProperties}
        >
          Visualize logic. Master complexity.
        </Box>
        {library && (
          <button
            type="button"
            title="Open the algorithm library"
            onClick={() => onNavigate(library.id)}
            style={{
              backgroundColor: COLORS.canvas,
              color: COLORS.onBadge,
              border: 'none',
              cursor: 'pointer',
              borderRadius: 36,
              padding: '2px 8px',
              height: 19,
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              fontFamily: FONT_LABEL,
              fontSize: '0.75rem',
              lineHeight: 1.2,
              whiteSpace: 'nowrap',
            } as React.CSSProperties}
          >
            Open the library →
          </button>
        )}
      </Box>

      <Box
        style={{
          backgroundColor: COLORS.canvas,
          borderBottom: `1px solid ${COLORS.hairlineStrong}`,
        } as React.CSSProperties}
      >
        <Flex
          gap="8px"
          align="center"
          wrap="wrap"
          style={{
            minHeight: 64,
            padding: '8px 20px',
            maxWidth: 1209,
            margin: '0 auto',
            boxSizing: 'border-box',
          } as React.CSSProperties}
          role="navigation"
          aria-label="Main learning modules"
        >
          <Flex align="center" gap="8px" style={{ marginRight: 16 }}>
            <BrandMark />
            <Text
              as="span"
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: '1.25rem',
                fontWeight: 300,
                letterSpacing: '-0.01em',
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              } as React.CSSProperties}
            >
              Hack the Algorithms
            </Text>
          </Flex>
          {items.map((item) => {
            const isActive = item.id === current;
            return (
              <Button
                key={item.id}
                type="button"
                variant="ghost"
                size="md"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onNavigate(item.id)}
                style={{
                  color: isActive ? COLORS.ink : COLORS.inkFaint,
                  textDecoration: isActive ? 'underline' : 'none',
                  textUnderlineOffset: 6,
                  textDecorationThickness: 1,
                } as React.CSSProperties}
              >
                {item.label}
              </Button>
            );
          })}
        </Flex>
      </Box>
    </Box>
  );
};
