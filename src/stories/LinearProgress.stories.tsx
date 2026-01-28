import type { Meta, StoryObj } from '@storybook/react';
import { CustomLinearProgress } from '../components/progress/Progress';
import { Box, Typography, Stack } from '@mui/material';

const meta = {
  title: 'Components/Progress/LinearProgress',
  component: CustomLinearProgress,
  parameters: {
    layout: 'padded',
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
};

export const Primary: Story = {
  args: {
    color: 'primary',
  },
};

export const Secondary: Story = {
  args: {
    color: 'secondary',
  },
};

export const Success: Story = {
  args: {
    color: 'success',
  },
};

export const Error: Story = {
  args: {
    color: 'error',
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
