import type { Meta, StoryObj } from '@storybook/react';
import { CustomSelect } from '../components/select/CustomSelect';
import { useState } from 'react';
import { Box } from '@mui/material';

/**
 * CustomSelect is a dropdown selection component with extensive customization options.
 * Perfect for forms, filters, and user selections from predefined options.
 * 
 * ## Features
 * - Single and multiple selection modes
 * - Variants: outlined, filled, standard
 * - Size options: small, medium
 * - Disabled options support
 * - Error states with helper text
 * - Full keyboard navigation
 * 
 * ## Usage
 * ```tsx
 * import { CustomSelect } from 'pss-ui-library';
 * 
 * const options = [
 *   { value: 'option1', label: 'Option 1' },
 *   { value: 'option2', label: 'Option 2' }
 * ];
 * 
 * <CustomSelect
 *   label="Choose option"
 *   options={options}
 *   value={selected}
 *   onChange={handleChange}
 * />
 * ```
 */
const meta = {
  title: 'Components/CustomSelect',
  component: CustomSelect,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A customizable dropdown select component with single/multiple selection support. Includes validation states, helper text, and disabled options.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label for the select field',
    },
    error: {
      control: 'boolean',
      description: 'Whether the select has an error',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the select is disabled',
    },
    size: {
      control: 'select',
      options: ['small', 'medium'],
      description: 'Size of the select',
    },
    variant: {
      control: 'select',
      options: ['outlined', 'filled', 'standard'],
      description: 'Variant of the select',
    },
    multiple: {
      table: { disable: true },
    },
  },
  decorators: [
    (Story) => (
      <Box sx={{ minWidth: 300 }}>
        <Story />
      </Box>
    ),
  ],
} satisfies Meta<typeof CustomSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

const countryOptions = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'ca', label: 'Canada' },
  { value: 'au', label: 'Australia' },
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' },
  { value: 'jp', label: 'Japan' },
  { value: 'in', label: 'India' },
];

const roleOptions = [
  { value: 'admin', label: 'Administrator' },
  { value: 'manager', label: 'Manager' },
  { value: 'user', label: 'User' },
  { value: 'guest', label: 'Guest', disabled: true },
];

const priorityOptions = [
  { value: 1, label: 'Low' },
  { value: 2, label: 'Medium' },
  { value: 3, label: 'High' },
  { value: 4, label: 'Critical' },
];

export const Default: Story = {
  args: {
    options: countryOptions,
    label: 'Country',
    defaultValue: '',
  },
  parameters: {
    docs: {
      description: {
        story: 'Default select dropdown with no initial value. Click to select an option.',
      },
    },
  },
};

export const WithValue: Story = {
  args: {
    options: countryOptions,
    label: 'Country',
    defaultValue: 'us',
  },
  parameters: {
    docs: {
      description: {
        story: 'Select with a pre-selected value. Fully interactive.',
      },
    },
  },
};

export const WithHelperText: Story = {
  args: {
    options: countryOptions,
    label: 'Country',
    helperText: 'Select your country',
    defaultValue: '',
  },
  parameters: {
    docs: {
      description: {
        story: 'Select with helper text below for additional guidance or instructions.',
      },
    },
  },
};

export const WithError: Story = {
  args: {
    options: countryOptions,
    label: 'Country',
    error: true,
    helperText: 'This field is required',
    defaultValue: '',
  },
};

export const Disabled: Story = {
  args: {
    options: countryOptions,
    label: 'Country',
    defaultValue: 'us',
    disabled: true,
  },
};

export const WithDisabledOptions: Story = {
  args: {
    options: roleOptions,
    label: 'Role',
    defaultValue: '',
    helperText: 'Guest role is currently unavailable',
  },
};

export const SmallSize: Story = {
  args: {
    options: countryOptions,
    label: 'Country',
    size: 'small',
    defaultValue: 'us',
  },
};

export const FilledVariant: Story = {
  args: {
    options: countryOptions,
    label: 'Country',
    variant: 'filled',
    defaultValue: 'uk',
  },
};

export const StandardVariant: Story = {
  args: {
    options: countryOptions,
    label: 'Country',
    variant: 'standard',
    defaultValue: 'ca',
  },
};

export const NumericValues: Story = {
  args: {
    options: priorityOptions,
    label: 'Priority',
    defaultValue: 2,
  },
};

export const Required: Story = {
  args: {
    options: countryOptions,
    label: 'Country',
    required: true,
    helperText: 'This field is required',
    defaultValue: '',
  },
};

export const MultipleSelection: Story = {
  args: {
    options: countryOptions,
  },
  render: () => {
    const [value, setValue] = useState<string[]>(['us', 'uk']);

    return (
      <CustomSelect
        options={countryOptions}
        label="Countries"
        multiple
        value={value}
        onChange={(e) => setValue(e.target.value as string[])}
        helperText="You can select multiple countries"
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Select with multiple selection enabled. Value must be an array. Click to select/deselect multiple options.',
      },
    },
  },
};

export const WithPlaceholder: Story = {
  args: {
    options: countryOptions,
    label: 'Country',
    defaultValue: '',
    displayEmpty: true,
    helperText: 'Please select a country',
  },
};

export const LongList: Story = {
  args: {
    options: [
      { value: 'af', label: 'Afghanistan' },
      { value: 'al', label: 'Albania' },
      { value: 'dz', label: 'Algeria' },
      { value: 'ad', label: 'Andorra' },
      { value: 'ao', label: 'Angola' },
      { value: 'ag', label: 'Antigua and Barbuda' },
      { value: 'ar', label: 'Argentina' },
      { value: 'am', label: 'Armenia' },
      { value: 'au', label: 'Australia' },
      { value: 'at', label: 'Austria' },
      { value: 'az', label: 'Azerbaijan' },
      { value: 'bs', label: 'Bahamas' },
      { value: 'bh', label: 'Bahrain' },
      { value: 'bd', label: 'Bangladesh' },
      { value: 'bb', label: 'Barbados' },
      { value: 'by', label: 'Belarus' },
      { value: 'be', label: 'Belgium' },
      { value: 'bz', label: 'Belize' },
      { value: 'bj', label: 'Benin' },
      { value: 'bt', label: 'Bhutan' },
    ],
    label: 'Country',
    defaultValue: 'au',
    helperText: 'Scroll to see more options',
  },
};

// Interactive example with state
const InteractiveTemplate = () => {
  const [value, setValue] = useState('');

  return (
    <CustomSelect
      options={countryOptions}
      label="Country"
      value={value}
      onChange={(e) => setValue(e.target.value as string)}
      helperText={value ? `You selected: ${countryOptions.find(o => o.value === value)?.label}` : 'Please select a country'}
    />
  );
};

export const Interactive: Story = {
  args: {
    options: countryOptions,
  },
  render: InteractiveTemplate,
};
