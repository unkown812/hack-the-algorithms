import type { FunctionComponent } from 'react';
import { Box } from './primitives';
import { COLORS, FONT_FAMILY } from './Theme';

type Props = {
  children: React.ReactNode;
};

export const Layout: FunctionComponent<Props> = ({ children }) => {
  return (
    <Box
      style={{
        backgroundColor: COLORS.canvas,
        minHeight: '100vh',
        color: COLORS.ink,
        fontFamily: FONT_FAMILY,
        fontWeight: 300,
      } as React.CSSProperties}
    >
      {children}
    </Box>
  );
};
