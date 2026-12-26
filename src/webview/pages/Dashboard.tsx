import { useState } from 'react';
import { Box, Flex, Text, Button } from '../components/primitives';
import { SearchBox } from '../components/SearchBox';
import { CategoryCard } from '../components/CategoryCard';
import { AlgorithmCard } from '../components/AlgorithmCard';
import { StatCard } from '../components/StatCard';
import { COLORS, FONT_FAMILY, SPACING, TYPOGRAPHY } from '../components/Theme';
import type { Algorithm } from '../../core/algorithms';

type Props = {
  algorithms: Algorithm[];
  onSelectAlgorithm: (id: string) => void;
  onOpenLibrary: () => void;
  onOpenPlayground: () => void;
  onOpenPractice: () => void;
  onOpenAIAssistant: () => void;
  onSelectCategory(_categoryId: string): void;
  onOpenOnboarding: () => void;
};

export const Dashboard = ({
  algorithms,
  onSelectAlgorithm,
  onOpenLibrary,
  onOpenPlayground,
  onOpenPractice,
  onOpenAIAssistant,
  onSelectCategory,
  onOpenOnboarding,
}: Props) => {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    ...new Set(algorithms.map((a) => a.category)),
  ].map((cat) => ({
    id: cat,
    name: cat.charAt(0).toUpperCase() + cat.slice(1),
    count: algorithms.filter((a) => a.category === cat).length,
  }));

  const filtered = algorithms.filter((algo) => {
    if (!searchQuery) {return true;}
    const q = searchQuery.toLowerCase();
    return (
      algo.name.toLowerCase().includes(q) ||
      algo.description.toLowerCase().includes(q) ||
      algo.tags.some((t: string) => t.toLowerCase().includes(q))
    );
  });

  return (
    <Box
      style={{
        padding: SPACING.xl,
        maxWidth: 1209,
        margin: '0 auto',
        fontFamily: FONT_FAMILY,
        color: COLORS.ink,
      } as React.CSSProperties}
    >
      <Box>
        <Flex justify="between" align="end" gap={SPACING.md} style={{ marginBottom: SPACING.xl, flexWrap: 'wrap' }}>
          <Box>
            <Text
              as="h1"
              style={{ ...TYPOGRAPHY.h1, color: COLORS.ink, margin: 0 } as React.CSSProperties}
            >
              DAA Learning Companion
            </Text>
            <Text
              as="p"
              style={{
                ...TYPOGRAPHY.body,
                color: COLORS.inkMuted,
                margin: '12px 0 0 0',
                fontSize: '1.125rem',
                maxWidth: '65ch',
              } as React.CSSProperties}
            >
              Understand Algorithms. Visualize Logic. Master Complexity.
            </Text>
          </Box>
          <Button variant="secondary" onClick={onOpenLibrary}>
            Browse Library
          </Button>
        </Flex>
      </Box>

      <SearchBox
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Search algorithms..."
      />

      <Box style={{ marginTop: SPACING.xl, borderTop: `1px solid ${COLORS.hairlineStrong}`, paddingTop: SPACING.xl }}>
        <Text
          as="h2"
          style={{ ...TYPOGRAPHY.h2, color: COLORS.ink, margin: '0 0 1.5rem 0' } as React.CSSProperties}
        >
          Quick Actions
        </Text>
        <Flex gap={SPACING.md} style={{ flexWrap: 'wrap' }}>
          <Button onClick={onOpenLibrary}>
            Explore Algorithms
          </Button>
          <Button variant="secondary" onClick={onOpenPlayground}>
            Open Code Playground
          </Button>
          <Button variant="secondary" onClick={onOpenPractice}>
            Open Practice Centre
          </Button>
          <Button variant="secondary" onClick={onOpenAIAssistant}>
            Ask the AI Assistant
          </Button>
          <Button variant="secondary" onClick={onOpenOnboarding}>
            Take the Onboarding Tour
          </Button>
        </Flex>
      </Box>

      <Box style={{ marginTop: SPACING.xl, borderTop: `1px solid ${COLORS.hairlineStrong}`, paddingTop: SPACING.xl }}>
        <Flex justify="between" align="center" style={{ marginBottom: SPACING.lg }}>
          <Text
            as="h2"
            style={{ ...TYPOGRAPHY.h2, color: COLORS.ink, margin: 0 } as React.CSSProperties}
          >
            Algorithm Categories
          </Text>
        </Flex>
        <Flex gap={SPACING.md} style={{ flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <CategoryCard
              key={cat.id}
              id={cat.id}
              name={cat.name}
              description={`Algorithms in the ${cat.name} category`}
              algorithmCount={cat.count}
              onClick={() => onSelectCategory(cat.id)}
            />
          ))}
        </Flex>
      </Box>

      <Box style={{ marginTop: SPACING.xl, borderTop: `1px solid ${COLORS.hairlineStrong}`, paddingTop: SPACING.xl }}>
        <Text
          as="h2"
          style={{ ...TYPOGRAPHY.h2, color: COLORS.ink, margin: '0 0 1.5rem 0' } as React.CSSProperties}
        >
          Learning Statistics
        </Text>
        <Flex gap={SPACING.md} style={{ flexWrap: 'wrap' }}>
          <StatCard label="Total Algorithms" value={algorithms.length} />
          <StatCard label="Categories" value={categories.length} subtitle="Available" />
          <StatCard label="Difficulty Levels" value="3" />
          <StatCard label="Primary Language" value="C" />
        </Flex>
      </Box>

      <Box style={{ marginTop: SPACING.xl, borderTop: `1px solid ${COLORS.hairlineStrong}`, paddingTop: SPACING.xl }}>
        <Text
          as="h2"
          style={{ ...TYPOGRAPHY.h2, color: COLORS.ink, margin: '0 0 1.5rem 0' } as React.CSSProperties}
        >
          Featured Algorithms
        </Text>
        <Flex gap={SPACING.md} style={{ flexWrap: 'wrap' }}>
          {filtered.slice(0, 6).map((algo) => (
            <AlgorithmCard
              key={algo.id}
              algorithm={algo}
              onSelect={onSelectAlgorithm}
            />
          ))}
        </Flex>
      </Box>
    </Box>
  );
};
