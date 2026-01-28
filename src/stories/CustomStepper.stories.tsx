import type { Meta, StoryObj } from '@storybook/react';
import { CustomStepper } from '../components/stepper/CustomStepper';

const meta = {
  title: 'Components/CustomStepper',
  component: CustomStepper,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    activeStep: {
      control: { type: 'number', min: 0, max: 4 },
      description: 'The index of the currently active step',
    },
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
      description: 'The orientation of the stepper',
    },
    alternativeLabel: {
      control: 'boolean',
      description: 'If true, labels are placed under the step icon',
    },
  },
} satisfies Meta<typeof CustomStepper>;

export default meta;
type Story = StoryObj<typeof meta>;

const defaultSteps = [
  { label: 'Select campaign settings' },
  { label: 'Create an ad group' },
  { label: 'Create an ad' },
];

export const Default: Story = {
  args: {
    steps: defaultSteps,
    activeStep: 0,
  },
};

export const StepTwo: Story = {
  args: {
    steps: defaultSteps,
    activeStep: 1,
  },
};

export const StepThree: Story = {
  args: {
    steps: defaultSteps,
    activeStep: 2,
  },
};

export const Completed: Story = {
  args: {
    steps: defaultSteps,
    activeStep: 3,
  },
};

export const WithOptionalStep: Story = {
  args: {
    steps: [
      { label: 'Select campaign settings' },
      { label: 'Create an ad group', optional: true },
      { label: 'Create an ad' },
    ],
    activeStep: 1,
  },
};

export const FiveSteps: Story = {
  args: {
    steps: [
      { label: 'Step 1' },
      { label: 'Step 2' },
      { label: 'Step 3' },
      { label: 'Step 4' },
      { label: 'Step 5' },
    ],
    activeStep: 2,
  },
};

export const VerticalOrientation: Story = {
  args: {
    steps: defaultSteps,
    activeStep: 1,
    orientation: 'vertical',
  },
};

export const AlternativeLabel: Story = {
  args: {
    steps: defaultSteps,
    activeStep: 1,
    alternativeLabel: true,
  },
};

export const WithOptionalSteps: Story = {
  args: {
    steps: [
      { label: 'Personal Information' },
      { label: 'Billing Address', optional: true },
      { label: 'Shipping Address', optional: true },
      { label: 'Payment Method' },
      { label: 'Review & Submit' },
    ],
    activeStep: 2,
  },
};
