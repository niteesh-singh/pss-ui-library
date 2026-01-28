import type { Meta, StoryObj } from '@storybook/react';
import { CustomSelect } from '../components/select/CustomSelect';
import { useState } from 'react';
import { Box } from '@mui/material';

const meta = {
  title: 'Components/CustomSelect',
  component: CustomSelect,
  parameters: {
    layout: 'centered',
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
      control: 'boolean',
      description: 'Whether multiple selection is allowed',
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
    value: '',
  },
};

export const WithValue: Story = {
  args: {
    options: countryOptions,
    label: 'Country',
    value: 'us',
  },
};

export const WithHelperText: Story = {
  args: {
    options: countryOptions,
    label: 'Country',
    helperText: 'Select your country',
    value: '',
  },
};

export const WithError: Story = {
  args: {
    options: countryOptions,
    label: 'Country',
    error: true,
    helperText: 'This field is required',
    value: '',
  },
};

export const Disabled: Story = {
  args: {
    options: countryOptions,
    label: 'Country',
    value: 'us',
    disabled: true,
  },
};

export const WithDisabledOptions: Story = {
  args: {
    options: roleOptions,
    label: 'Role',
    value: '',
    helperText: 'Guest role is currently unavailable',
  },
};

export const SmallSize: Story = {
  args: {
    options: countryOptions,
    label: 'Country',
    size: 'small',
    value: 'us',
  },
};

export const FilledVariant: Story = {
  args: {
    options: countryOptions,
    label: 'Country',
    variant: 'filled',
    value: 'uk',
  },
};

export const StandardVariant: Story = {
  args: {
    options: countryOptions,
    label: 'Country',
    variant: 'standard',
    value: 'ca',
  },
};

export const NumericValues: Story = {
  args: {
    options: priorityOptions,
    label: 'Priority',
    value: 2,
  },
};

export const Required: Story = {
  args: {
    options: countryOptions,
    label: 'Country',
    required: true,
    helperText: 'This field is required',
    value: '',
  },
};

export const MultipleSelection: Story = {
  args: {
    options: countryOptions,
    label: 'Countries',
    multiple: true,
    value: ['us', 'uk'],
    helperText: 'You can select multiple countries',
  },
};

export const WithPlaceholder: Story = {
  args: {
    options: countryOptions,
    label: 'Country',
    value: '',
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
    value: 'au',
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
  render: InteractiveTemplate,
};
