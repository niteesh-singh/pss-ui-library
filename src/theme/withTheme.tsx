import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from './ThemeProvider';

export function withTheme<P extends object>(
  Component: React.ComponentType<P>
): React.FC<P> {
  return (props: P) => (
    <ThemeProvider theme={theme}>
      <Component {...props} />
    </ThemeProvider>
  );
}