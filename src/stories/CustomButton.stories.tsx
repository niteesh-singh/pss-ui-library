import type { Meta, StoryObj } from '@storybook/react';
import { CustomButton, PrimaryButton, SecondaryButton, DangerButton } from '../components/button/CustomButton';

/**
 * CustomButton is a pre-styled button component built on top of Material-UI's Button.
 * It provides a consistent design with custom styling including rounded corners, hover effects,
 * and support for loading states.
 * 
 * ## Features
 * - Multiple variants: contained, outlined, text
 * - Color options: primary, secondary, success, error, info, warning
 * - Size options: small, medium, large
 * - Loading state support
 * - Fully accessible and responsive
 * 
 * ## Usage
 * ```tsx
 * import { CustomButton, PrimaryButton } from 'pss-ui-library';
 * 
 * <CustomButton variant="contained" color="primary" onClick={handleClick}>
 *   Click Me
 * </CustomButton>
 * 
 * // Or use pre-configured variants
 * <PrimaryButton onClick={handleSubmit}>Submit</PrimaryButton>
 * ```
 */
const meta = {
  title: 'Components/CustomButton',
  component: CustomButton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A customizable button component with pre-styled variants and loading state support. Built on Material-UI Button with enhanced styling for consistent branding.',
      },
    },
  },
  tags: ['autodocs'],
  // More on argTypes: https://storybook.js.org/docs/api/argtypes
  argTypes: {
    variant: {
      control: 'select',
      options: ['text', 'outlined', 'contained'],
    },
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'error', 'info', 'warning'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    disabled: {
      control: 'boolean',
    },
    loading: {
      control: 'boolean',
    },
  },
  // Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#story-args
  args: { onClick: () => {} },
} satisfies Meta<typeof CustomButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Default Button',
    variant: 'contained',
  },
  parameters: {
    docs: {
      description: {
        story: 'The default button with contained variant and no specific color.',
      },
    },
  },
};

export const Primary: Story = {
  args: {
    children: 'Primary Button',
    variant: 'contained',
    color: 'primary',
  },
  parameters: {
    docs: {
      description: {
        story: 'Primary button for main actions. Uses the primary theme color with contained variant.',
      },
    },
  },
};

export const Secondary: Story = {
  args: {
    children: 'Secondary Button',
    variant: 'outlined',
    color: 'secondary',
  },
  parameters: {
    docs: {
      description: {
        story: 'Secondary button for alternative actions. Uses outlined variant with secondary color.',
      },
    },
  },
};

export const Error: Story = {
  args: {
    children: 'Error Button',
    variant: 'contained',
    color: 'error',
  },
  parameters: {
    docs: {
      description: {
        story: 'Error/danger button for destructive actions like delete or cancel. Uses error color.',
      },
    },
  },
};

export const Text: Story = {
  args: {
    children: 'Text Button',
    variant: 'text',
    color: 'primary',
  },
};

export const Outlined: Story = {
  args: {
    children: 'Outlined Button',
    variant: 'outlined',
    color: 'primary',
  },
};

export const Small: Story = {
  args: {
    children: 'Small Button',
    size: 'small',
    variant: 'contained',
    color: 'primary',
  },
};

export const Medium: Story = {
  args: {
    children: 'Medium Button',
    size: 'medium',
    variant: 'contained',
    color: 'primary',
  },
};

export const Large: Story = {
  args: {
    children: 'Large Button',
    size: 'large',
    variant: 'contained',
    color: 'primary',
  },
};

export const Loading: Story = {
  args: {
    children: 'Loading Button',
    loading: true,
    variant: 'contained',
    color: 'primary',
  },
  parameters: {
    docs: {
      description: {
        story: 'Button in loading state. Shows "Loading..." text and is automatically disabled. Useful for async operations like form submissions or API calls.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    children: 'Disabled Button',
    disabled: true,
    variant: 'contained',
    color: 'primary',
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled button that cannot be clicked. Use when an action is temporarily unavailable.',
      },
    },
  },
};

export const WithPrimaryComponent: Story = {
  render: () => <PrimaryButton>Primary Component</PrimaryButton>,
  parameters: {
    docs: {
      description: {
        story: 'Pre-configured PrimaryButton component with contained variant and primary color applied by default.',
      },
    },
  },
};

export const WithSecondaryComponent: Story = {
  render: () => <SecondaryButton>Secondary Component</SecondaryButton>,
  parameters: {
    docs: {
      description: {
        story: 'Pre-configured SecondaryButton component with outlined variant and secondary color applied by default.',
      },
    },
  },
};

export const WithDangerComponent: Story = {
  render: () => <DangerButton>Danger Component</DangerButton>,
  parameters: {
    docs: {
      description: {
        story: 'Pre-configured DangerButton component with contained variant and error color applied by default. Use for destructive actions.',
      },
    },
  },
};
