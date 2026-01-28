import type { Meta, StoryObj } from '@storybook/react';
import { CustomLinearProgress } from '../components/progress/Progress';
import { Box, Typography, Stack } from '@mui/material';

/**
 * CustomLinearProgress displays loading or progress state in a horizontal bar format.
 * Ideal for showing upload progress, loading states, or task completion.
 * 
 * ## Features
 * - Variants: determinate, indeterminate, buffer, query
 * - Multiple color options
 * - Full width responsive design
 * - Smooth animations
 * 
 * ## Usage
 * ```tsx
 * import { CustomLinearProgress } from 'pss-ui-library';
 * 
 * // Loading state
 * <CustomLinearProgress color="primary" />
 * 
 * // Progress percentage
 * <CustomLinearProgress variant="determinate" value={60} />
 * ```
 */
const meta = {
  title: 'Components/Progress/LinearProgress',
  component: CustomLinearProgress,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A linear progress bar for showing loading states or progress percentages. Perfect for file uploads, page loading, and task completion.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['determinate', 'indeterminate', 'buffer', 'query'],
      description: 'Progress variant',
    },
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'error', 'info', 'warning', 'inherit'],
      description: 'Color of the progress indicator',
    },
    value: {
      control: { type: 'number', min: 0, max: 100 },
      description: 'Progress value (for determinate variant)',
    },
    valueBuffer: {
      control: { type: 'number', min: 0, max: 100 },
      description: 'Buffer value (for buffer variant)',
    },
  },
  decorators: [
    (Story) => (
      <Box sx={{ width: '100%', maxWidth: 600, p: 2 }}>
        <Story />
      </Box>
    ),
  ],
} satisfies Meta<typeof CustomLinearProgress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
  parameters: {
    docs: {
      description: {
        story: 'Default indeterminate linear progress bar with primary color.',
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
        story: 'Linear progress with primary theme color. Most common for page loading.',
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
        story: 'Linear progress with secondary color for alternative contexts.',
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
        story: 'Success-colored progress bar. Great for successful upload or completion indicators.',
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
        story: 'Error-colored progress bar for operations with issues or warnings.',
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

export const Determinate25: Story = {
  args: {
    variant: 'determinate',
    value: 25,
  },
};

export const Determinate50: Story = {
  args: {
    variant: 'determinate',
    value: 50,
    color: 'primary',
  },
};

export const Determinate75: Story = {
  args: {
    variant: 'determinate',
    value: 75,
    color: 'success',
  },
};

export const Determinate100: Story = {
  args: {
    variant: 'determinate',
    value: 100,
    color: 'success',
  },
};

export const Buffer: Story = {
  args: {
    variant: 'buffer',
    value: 60,
    valueBuffer: 80,
  },
};

export const Query: Story = {
  args: {
    variant: 'query',
  },
};

export const WithLabel: Story = {
  render: (args) => (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        <Typography variant="body2" color="text.secondary" sx={{ minWidth: 50 }}>
          {`${args.value || 0}%`}
        </Typography>
      </Box>
      <CustomLinearProgress {...args} />
    </Box>
  ),
  args: {
    variant: 'determinate',
    value: 65,
    color: 'primary',
  },
};

export const Stacked: Story = {
  render: () => (
    <Stack spacing={2}>
      <Box>
        <Typography variant="body2" gutterBottom>Loading assets...</Typography>
        <CustomLinearProgress variant="determinate" value={30} />
      </Box>
      <Box>
        <Typography variant="body2" gutterBottom>Processing data...</Typography>
        <CustomLinearProgress variant="determinate" value={60} color="secondary" />
      </Box>
      <Box>
        <Typography variant="body2" gutterBottom>Finalizing...</Typography>
        <CustomLinearProgress variant="determinate" value={90} color="success" />
      </Box>
    </Stack>
  ),
};

export const MultipleColors: Story = {
  render: () => (
    <Stack spacing={2}>
      <CustomLinearProgress color="primary" />
      <CustomLinearProgress color="secondary" />
      <CustomLinearProgress color="success" />
      <CustomLinearProgress color="error" />
      <CustomLinearProgress color="warning" />
      <CustomLinearProgress color="info" />
    </Stack>
  ),
};
