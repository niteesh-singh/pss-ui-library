import type { Meta, StoryObj } from '@storybook/react';
import { CustomTextBox } from '../components/textbox/TextBox';
import { Box } from '@mui/material';

/**
 * CustomTextBox is a versatile text input component built on Material-UI's TextField.
 * It supports multiple variants, input types, validation states, and multiline input.
 * 
 * ## Features
 * - Multiple variants: outlined, filled, standard
 * - Input types: text, password, email, number, tel, url, search
 * - Size options: small, medium
 * - Validation states with error messages
 * - Multiline support with row control
 * - Full width option for responsive layouts
 * 
 * ## Usage
 * ```tsx
 * import { CustomTextBox } from 'pss-ui-library';
 * 
 * <CustomTextBox
 *   label="Email"
 *   type="email"
 *   variant="outlined"
 *   error={hasError}
 *   helperText="Enter your email address"
 * />
 * ```
 */
const meta = {
  title: 'Components/CustomTextBox',
  component: CustomTextBox,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A flexible text input component with multiple variants, validation support, and extensive customization options. Perfect for forms and user input.',
      },
    },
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
type Story = StoryObj<typeof CustomTextBox>;

export const Default: Story = {
  args: { 
    label: 'Default Text Field',
    placeholder: 'Enter text...',
  },
  parameters: {
    docs: {
      description: {
        story: 'Default text field with standard styling and placeholder text.',
      },
    },
  },
};

export const Outlined: Story = {
  args: {
    label: 'Outlined',
    variant: 'outlined',
    placeholder: 'Enter text...',
  },
  parameters: {
    docs: {
      description: {
        story: 'Outlined variant with a border. Most commonly used variant for forms.',
      },
    },
  },
};

export const Filled: Story = {
  args: {
    label: 'Filled',
    variant: 'filled',
    placeholder: 'Enter text...',
  },
  parameters: {
    docs: {
      description: {
        story: 'Filled variant with a background color. Good for dense layouts.',
      },
    },
  },
};

export const Standard: Story = {
  args: {
    label: 'Standard',
    variant: 'standard',
    placeholder: 'Enter text...',
  },
  parameters: {
    docs: {
      description: {
        story: 'Standard variant with bottom border only. Clean and minimal appearance.',
      },
    },
  },
};

export const WithValue: Story = {
  args: {
    label: 'With Value',
    value: 'Some text value',
    variant: 'outlined',
  },
  parameters: {
    docs: {
      description: {
        story: 'Text field with a predefined value. Use for controlled inputs.',
      },
    },
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Username',
    helperText: 'Enter your username',
    variant: 'outlined',
  },
  parameters: {
    docs: {
      description: {
        story: 'Text field with helper text below for additional guidance.',
      },
    },
  },
};

export const WithError: Story = {
  args: {
    label: 'Email',
    error: true,
    helperText: 'Please enter a valid email address',
    variant: 'outlined',
  },
  parameters: {
    docs: {
      description: {
        story: 'Text field in error state with validation message. Use for form validation.',
      },
    },
  },
};

export const Required: Story = {
  args: {
    label: 'Required Field',
    required: true,
    helperText: 'This field is required',
    variant: 'outlined',
  },
  parameters: {
    docs: {
      description: {
        story: 'Required field with asterisk indicator. Shows validation requirement to users.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled',
    value: 'Cannot edit this',
    disabled: true,
    variant: 'outlined',
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled text field that cannot be edited. Use for read-only display.',
      },
    },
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
  parameters: {
    docs: {
      description: {
        story: 'Multiline text field (textarea) with fixed number of rows. Ideal for comments and descriptions.',
      },
    },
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
  parameters: {
    docs: {
      description: {
        story: 'Multiline text field that grows with content up to maxRows limit.',
      },
    },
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
