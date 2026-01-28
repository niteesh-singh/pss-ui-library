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
    options: {
      storySort: {
        order: [
          'Configure your project',
          'Components',
          [
            'CustomButton',
            'CustomStepper',
            'CustomTable',
            'CustomSelect',
            'Progress',
            ['CircularProgress', 'LinearProgress'],
            'CustomTextBox', 
            'CustomCheckbox',
            'CustomRating',
          ],
        ],
      },
    },
  },
};

export default preview;