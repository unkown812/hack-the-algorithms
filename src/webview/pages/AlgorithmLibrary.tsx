import { useState } from 'react';
import { Box, Flex, Text, Button } from '../components/primitives';
import { SearchBox } from '../components/SearchBox';
import { AlgorithmCard } from '../components/AlgorithmCard';
import { COLORS, FONT_LABEL, SPACING, TYPOGRAPHY } from '../components/Theme';
import type { Algorithm } from '../../core/algorithms';

type Props = {
  algorithms: Algorithm[];
  initialCategory?: string;
  onSelectAlgorithm: (id: string) => void;
  onBack: () => void;
};

export const AlgorithmLibrary = ({
  algorithms,
  initialCategory,
  onSelectAlgorithm,
  onBack,
}: Props) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = algorithms.filter((algo) => {
    if (initialCategory) {
      if (algo.category.toLowerCase() !== initialCategory.toLowerCase()) {
        return false;
      }
    }
    if (!searchQuery) {return true;}
    const q = searchQuery.toLowerCase();
    return (
      algo.name.toLowerCase().includes(q) ||
      algo.description.toLowerCase().includes(q) ||
      algo.tags.some((t: string) => t.toLowerCase().includes(q)) ||
      algo.category.toLowerCase().includes(q)
    );
  });

  return (
    <Box style={{ backgroundColor: COLORS.canvas }}>
      {/* Library header inverts the system: sky surface, charcoal text, and
          the pale search field (hero-light + search-input in DESIGN.md). */}
      <Box
        style={{
          backgroundColor: COLORS.surfaceSky,
          color: COLORS.onPrimary,
          padding: '40px 20px',
        } as React.CSSProperties}
      >
        <Box style={{ maxWidth: 1209, margin: '0 auto' } as React.CSSProperties}>
          <Box style={{ marginBottom: SPACING.md }}>
            <Button variant="outlineLight" onClick={onBack}>
              ← Back to Dashboard
            </Button>
          </Box>
          <Flex
            justify="between"
            align="end"
            gap={SPACING.xl}
            style={{ flexWrap: 'wrap' }}
          >
            <Box>
              <Text
                as="h1"
                style={{
                  ...TYPOGRAPHY.h1,
                  fontWeight: 380,
                  color: COLORS.onPrimary,
                  margin: 0,
                } as React.CSSProperties}
              >
                Algorithm Library
              </Text>
            </Box>
            <Box style={{ flex: '1 1 320px', maxWidth: 480 }}>
              <SearchBox
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search algorithms..."
                tone="light"
              />
            </Box>
          </Flex>
        </Box>
      </Box>

      <Box
        style={{
          padding: SPACING.xl,
          maxWidth: 1209,
          margin: '0 auto',
          color: COLORS.ink,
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
          {filtered.length} algorithm{filtered.length !== 1 ? 's' : ''} found
        </Text>

        <Flex gap={SPACING.md} style={{ marginTop: SPACING.lg, flexWrap: 'wrap' }}>
          {filtered.map((algo) => (
            <Box key={algo.id} style={{ flex: '1 1 300px', minWidth: 280 } as React.CSSProperties}>
              <AlgorithmCard
                algorithm={algo}
                onSelect={onSelectAlgorithm}
              />
            </Box>
          ))}
          {filtered.length === 0 && (
            <Box style={{ flexBasis: '100%', textAlign: 'center', padding: SPACING.xl } as React.CSSProperties}>
              <Text as="p" style={{ ...TYPOGRAPHY.body, color: COLORS.inkMuted, margin: 0 } as React.CSSProperties}>
                No algorithms found matching your search.
              </Text>
            </Box>
          )}
        </Flex>
      </Box>
    </Box>
  );
};
