import type { Meta, StoryObj } from '@storybook/react';
import { CustomCheckbox } from '../components/checkbox/CustomCheckbox';
import { Box, Stack, FormGroup, FormLabel, FormControl } from '@mui/material';
import React from 'react';

/**
 * CustomCheckbox is a checkbox component for binary selections with optional labels.
 * Perfect for forms, settings, and multi-select lists.
 * 
 * ## Features
 * - Optional label support
 * - Multiple color options
 * - Size variants (small, medium)
 * - Indeterminate state
 * - Disabled state
 * - Controlled and uncontrolled modes
 * 
 * ## Usage
 * ```tsx
 * import { CustomCheckbox } from 'pss-ui-library';
 * 
 * // With label
 * <CustomCheckbox 
 *   label="Accept terms"
 *   checked={accepted}
 *   onChange={(e) => setAccepted(e.target.checked)}
 * />
 * 
 * // Without label
 * <CustomCheckbox checked={value} onChange={handleChange} />
 * ```
 */
const meta = {
  title: 'Components/CustomCheckbox',
  component: CustomCheckbox,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A checkbox component with optional label support. Ideal for forms, selections, and toggleable options.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label text for the checkbox',
    },
    checked: {
      table: { disable: true },
    },
    defaultChecked: {
      table: { disable: true },
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the checkbox is disabled',
    },
    indeterminate: {
      control: 'boolean',
      description: 'Whether the checkbox is in indeterminate state',
    },
    color: {
      control: 'select',
      options: ['default', 'primary', 'secondary', 'success', 'error', 'info', 'warning'],
      description: 'Color of the checkbox',
    },
    size: {
      control: 'select',
      options: ['small', 'medium'],
      description: 'Size of the checkbox',
    },
  },
  decorators: [
    (Story) => (
      <Box sx={{ p: 2 }}>
        <Story />
      </Box>
    ),
  ],
} satisfies Meta<typeof CustomCheckbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Default Checkbox',
    defaultChecked: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Default checkbox with label. Click to toggle checked state.',
      },
    },
  },
};

export const Checked: Story = {
  args: {
    label: 'Checked',
    defaultChecked: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox starting in checked state. Clickable and interactive.',
      },
    },
  },
};

export const Unchecked: Story = {
  args: {
    label: 'Unchecked',
    defaultChecked: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox starting in unchecked state.',
      },
    },
  },
};

export const WithoutLabel: Story = {
  args: {
    defaultChecked: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox without label. Useful when label is provided separately or for compact layouts.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled',
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled checkbox that cannot be interacted with.',
      },
    },
  },
};

export const DisabledChecked: Story = {
  args: {
    label: 'Disabled Checked',
    disabled: true,
    defaultChecked: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled checkbox in checked state. Shows selected but not interactive.',
      },
    },
  },
};

export const Indeterminate: Story = {
  args: {
    label: 'Indeterminate',
    indeterminate: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Indeterminate state, typically used for "select all" when only some items are selected.',
      },
    },
  },
};

export const Primary: Story = {
  args: {
    label: 'Primary Color',
    color: 'primary',
    defaultChecked: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox with primary theme color.',
      },
    },
  },
};

export const Secondary: Story = {
  args: {
    label: 'Secondary Color',
    color: 'secondary',
    defaultChecked: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox with secondary theme color.',
      },
    },
  },
};

export const Success: Story = {
  args: {
    label: 'Success',
    color: 'success',
    defaultChecked: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox with success/green color. Use for positive confirmations.',
      },
    },
  },
};

export const Error: Story = {
  args: {
    label: 'Error',
    color: 'error',
    defaultChecked: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox with error/red color. Use for critical selections or warnings.',
      },
    },
  },
};

export const SmallSize: Story = {
  args: {
    label: 'Small Size',
    size: 'small',
    defaultChecked: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Small-sized checkbox for compact layouts or dense forms.',
      },
    },
  },
};

export const MediumSize: Story = {
  args: {
    label: 'Medium Size',
    size: 'medium',
    defaultChecked: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Medium-sized checkbox (default). Standard size for most use cases.',
      },
    },
  },
};


