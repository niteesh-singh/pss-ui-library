import type { Meta, StoryObj } from '@storybook/react';
import { CustomStepper } from '../components/stepper/CustomStepper';

/**
 * CustomStepper displays progress through numbered steps in a process or workflow.
 * Perfect for multi-step forms, checkout flows, or guided processes.
 * 
 * ## Features
 * - Horizontal and vertical orientations
 * - Active step highlighting
 * - Optional steps support
 * - Alternative label positioning
 * - Accessible with step indicators
 * 
 * ## Usage
 * ```tsx
 * import { CustomStepper } from 'pss-ui-library';
 * 
 * const steps = [
 *   { label: 'Select items' },
 *   { label: 'Shipping info' },
 *   { label: 'Payment' },
 *   { label: 'Review' }
 * ];
 * 
 * <CustomStepper steps={steps} activeStep={currentStep} />
 * ```
 */
const meta = {
  title: 'Components/CustomStepper',
  component: CustomStepper,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A stepper component for displaying progress through multi-step processes. Ideal for forms, wizards, and checkout flows.',
      },
    },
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
  parameters: {
    docs: {
      description: {
        story: 'Stepper at the first step. Shows how the stepper looks at the beginning of a process.',
      },
    },
  },
};

export const StepTwo: Story = {
  args: {
    steps: defaultSteps,
    activeStep: 1,
  },
  parameters: {
    docs: {
      description: {
        story: 'Stepper at the second step with previous step completed.',
      },
    },
  },
};

export const StepThree: Story = {
  args: {
    steps: defaultSteps,
    activeStep: 2,
  },
  parameters: {
    docs: {
      description: {
        story: 'Stepper at the final step showing progression through all previous steps.',
      },
    },
  },
};

export const Completed: Story = {
  args: {
    steps: defaultSteps,
    activeStep: 3,
  },
  parameters: {
    docs: {
      description: {
        story: 'All steps completed. Active step is beyond the last step, showing completion state.',
      },
    },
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
  parameters: {
    docs: {
      description: {
        story: 'Stepper with an optional step. Optional steps are marked with "Optional" label.',
      },
    },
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
