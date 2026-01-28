import type { Meta, StoryObj } from '@storybook/react';
import { CustomCircularProgress } from '../components/progress/Progress';
import { Box, Typography, Stack } from '@mui/material';

/**
 * CustomCircularProgress displays loading or progress state in a circular format.
 * Perfect for indicating ongoing processes, file uploads, or loading states.
 * 
 * ## Features
 * - Variants: determinate (with percentage), indeterminate (spinning)
 * - Multiple color options
 * - Customizable size and thickness
 * - Accessible with ARIA labels
 * 
 * ## Usage
 * ```tsx
 * import { CustomCircularProgress } from 'pss-ui-library';
 * 
 * // Indeterminate (loading)
 * <CustomCircularProgress color="primary" />
 * 
 * // Determinate (progress)
 * <CustomCircularProgress variant="determinate" value={75} />
 * ```
 */
const meta = {
  title: 'Components/Progress/CircularProgress',
  component: CustomCircularProgress,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A circular progress indicator for showing loading states or progress percentages. Supports both determinate and indeterminate modes.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['determinate', 'indeterminate'],
      description: 'Progress variant',
    },
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'error', 'info', 'warning', 'inherit'],
      description: 'Color of the progress indicator',
    },
    size: {
      control: { type: 'number', min: 10, max: 200 },
      description: 'Size of the circular progress',
    },
    thickness: {
      control: { type: 'number', min: 1, max: 10 },
      description: 'Thickness of the progress circle',
    },
    value: {
      control: { type: 'number', min: 0, max: 100 },
      description: 'Progress value (for determinate variant)',
    },
  },
  decorators: [
    (Story) => (
      <Box sx={{ p: 4 }}>
        <Story />
      </Box>
    ),
  ],
} satisfies Meta<typeof CustomCircularProgress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
  parameters: {
    docs: {
      description: {
        story: 'Default indeterminate circular progress indicator with primary color.',
      },
    },
  },
};

export const Primary: Story = {
  args: {
    color: 'primary',
  },
  parameters: {
    docs: {
      description: {
        story: 'Circular progress with primary theme color. Best for main loading indicators.',
      },
    },
  },
};

export const Secondary: Story = {
  args: {
    color: 'secondary',
  },
  parameters: {
    docs: {
      description: {
        story: 'Circular progress with secondary color for alternative loading states.',
      },
    },
  },
};

export const Success: Story = {
  args: {
    color: 'success',
  },
  parameters: {
    docs: {
      description: {
        story: 'Success-colored progress indicator. Use for successful operations in progress.',
      },
    },
  },
};

export const Error: Story = {
  args: {
    color: 'error',
  },
  parameters: {
    docs: {
      description: {
        story: 'Error-colored progress indicator for operations that need attention.',
      },
    },
  },
};

export const Warning: Story = {
  args: {
    color: 'warning',
  },
};

export const Info: Story = {
  args: {
    color: 'info',
  },
};

export const LargeSize: Story = {
  args: {
    size: 60,
  },
};

export const SmallSize: Story = {
  args: {
    size: 20,
  },
};

export const Thick: Story = {
  args: {
    thickness: 8,
    size: 50,
  },
};

export const Thin: Story = {
  args: {
    thickness: 2,
    size: 50,
  },
};

export const Determinate25: Story = {
  args: {
    variant: 'determinate',
    value: 25,
    size: 50,
  },
};

export const Determinate50: Story = {
  args: {
    variant: 'determinate',
    value: 50,
    size: 50,
    color: 'primary',
  },
};

export const Determinate75: Story = {
  args: {
    variant: 'determinate',
    value: 75,
    size: 50,
    color: 'success',
  },
};

export const Determinate100: Story = {
  args: {
    variant: 'determinate',
    value: 100,
    size: 50,
    color: 'success',
  },
};

export const WithLabel: Story = {
  render: (args) => (
    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
      <CustomCircularProgress {...args} />
      <Box
        sx={{
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          position: 'absolute',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant="caption" component="div" color="text.secondary">
          {`${args.value || 0}%`}
        </Typography>
      </Box>
    </Box>
  ),
  args: {
    variant: 'determinate',
    value: 65,
    size: 80,
    color: 'primary',
  },
};

export const VariousSizes: Story = {
  render: () => (
    <Stack direction="row" spacing={2} alignItems="center">
      <CustomCircularProgress size={20} />
      <CustomCircularProgress size={30} />
      <CustomCircularProgress size={40} />
      <CustomCircularProgress size={50} />
      <CustomCircularProgress size={60} />
    </Stack>
  ),
};
