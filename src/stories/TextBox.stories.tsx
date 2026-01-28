import type { Meta, StoryObj } from '@storybook/react';
import { CustomTextBox } from '../components/textbox/TextBox';
import { Box } from '@mui/material';

const meta = {
  title: 'Components/CustomTextBox',
  component: CustomTextBox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['outlined', 'filled', 'standard'],
      description: 'The variant of the text field',
    },
    size: {
      control: 'select',
      options: ['small', 'medium'],
      description: 'Size of the text field',
    },
    type: {
      control: 'select',
      options: ['text', 'password', 'email', 'number', 'tel', 'url', 'search'],
      description: 'Input type',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the text field is disabled',
    },
    required: {
      control: 'boolean',
      description: 'Whether the text field is required',
    },
    error: {
      control: 'boolean',
      description: 'Whether the text field has an error',
    },
    multiline: {
      control: 'boolean',
      description: 'Whether the text field is multiline',
    },
    rows: {
      control: { type: 'number', min: 1, max: 20 },
      description: 'Number of rows for multiline text field',
    },
    focused: {
      control: 'boolean',
      description: 'Whether the text field is focused',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Whether the text field takes full width',
    },
  },
  decorators: [
    (Story) => (
      <Box sx={{ minWidth: 300 }}>
        <Story />
      </Box>
    ),
  ],
} satisfies Meta<typeof CustomTextBox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Default Text Field',
    placeholder: 'Enter text...',
  },
};

export const Outlined: Story = {
  args: {
    label: 'Outlined',
    variant: 'outlined',
    placeholder: 'Enter text...',
  },
};

export const Filled: Story = {
  args: {
    label: 'Filled',
    variant: 'filled',
    placeholder: 'Enter text...',
  },
};

export const Standard: Story = {
  args: {
    label: 'Standard',
    variant: 'standard',
    placeholder: 'Enter text...',
  },
};

export const WithValue: Story = {
  args: {
    label: 'With Value',
    value: 'Some text value',
    variant: 'outlined',
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Username',
    helperText: 'Enter your username',
    variant: 'outlined',
  },
};

export const WithError: Story = {
  args: {
    label: 'Email',
    error: true,
    helperText: 'Please enter a valid email address',
    variant: 'outlined',
  },
};

export const Required: Story = {
  args: {
    label: 'Required Field',
    required: true,
    helperText: 'This field is required',
    variant: 'outlined',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled',
    value: 'Cannot edit this',
    disabled: true,
    variant: 'outlined',
  },
};

export const SmallSize: Story = {
  args: {
    label: 'Small Size',
    size: 'small',
    variant: 'outlined',
  },
};

export const Password: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter password',
    variant: 'outlined',
  },
};

export const Email: Story = {
  args: {
    label: 'Email',
    type: 'email',
    placeholder: 'Enter email',
    variant: 'outlined',
  },
};

export const Number: Story = {
  args: {
    label: 'Age',
    type: 'number',
    variant: 'outlined',
  },
};

export const Multiline: Story = {
  args: {
    label: 'Comments',
    multiline: true,
    rows: 4,
    placeholder: 'Enter your comments...',
    variant: 'outlined',
  },
};

export const MultilineWithMaxRows: Story = {
  args: {
    label: 'Description',
    multiline: true,
    maxRows: 6,
    placeholder: 'Enter description...',
    variant: 'outlined',
  },
};

export const FullWidth: Story = {
  args: {
    label: 'Full Width',
    fullWidth: true,
    variant: 'outlined',
  },
  decorators: [
    (Story) => (
      <Box sx={{ width: '100%', maxWidth: 600 }}>
        <Story />
      </Box>
    ),
  ],
};

export const Search: Story = {
  args: {
    label: 'Search',
    type: 'search',
    placeholder: 'Search...',
    variant: 'outlined',
  },
};

export const WithDefaultValue: Story = {
  args: {
    label: 'With Default Value',
    defaultValue: 'Default text',
    variant: 'outlined',
  },
};

export const ReadOnly: Story = {
  args: {
    label: 'Read Only',
    value: 'This is read-only',
    InputProps: {
      readOnly: true,
    },
    variant: 'outlined',
  },
};

export const WithPlaceholder: Story = {
  args: {
    placeholder: 'Placeholder without label',
    variant: 'outlined',
  },
};

export const ColorPrimary: Story = {
  args: {
    label: 'Primary Color',
    color: 'primary',
    focused: true,
    variant: 'outlined',
  },
};

export const ColorSecondary: Story = {
  args: {
    label: 'Secondary Color',
    color: 'secondary',
    focused: true,
    variant: 'outlined',
  },
};

export const ColorSuccess: Story = {
  args: {
    label: 'Success Color',
    color: 'success',
    focused: true,
    variant: 'outlined',
  },
};

export const ColorError: Story = {
  args: {
    label: 'Error Color',
    color: 'error',
    focused: true,
    variant: 'outlined',
  },
};
