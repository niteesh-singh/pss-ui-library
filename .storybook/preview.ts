import type { Preview } from '@storybook/react-webpack5';
import * as React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from '../src/theme/ThemeProvider';

const preview: Preview = {
  decorators: [
    (Story) => React.createElement(ThemeProvider, { theme }, React.createElement(Story, null)),
  ],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
};

export default preview;