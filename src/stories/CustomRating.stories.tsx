import type { Meta, StoryObj } from '@storybook/react';
import { CustomRating } from '../components/rating/CustomRating';
import { Box, Typography, Stack } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import FavoriteIcon from '@mui/icons-material/Favorite';
import React from 'react';

/**
 * CustomRating allows users to provide ratings or display rating values.
 * Perfect for reviews, feedback forms, and displaying satisfaction levels.
 * 
 * ## Features
 * - Customizable maximum rating value
 * - Half-star precision support
 * - Read-only mode for display
 * - Custom icons support
 * - Multiple size options
 * - Hover feedback
 * 
 * ## Usage
 * ```tsx
 * import { CustomRating } from 'pss-ui-library';
 * 
 * // Interactive rating
 * <CustomRating 
 *   value={rating}
 *   onChange={(event, newValue) => setRating(newValue)}
 * />
 * 
 * // Read-only display
 * <CustomRating value={4.5} precision={0.5} readOnly />
 * ```
 */
const meta = {
  title: 'Components/CustomRating',
  component: CustomRating,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A rating component for collecting user feedback or displaying rating values. Supports half-star precision, custom icons, and read-only mode.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: { type: 'number', min: 0, max: 5, step: 0.5 },
      description: 'The rating value (controlled)',
    },
    name: {
      table: { disable: true },
    },
    max: {
      control: { type: 'number', min: 1, max: 10 },
      description: 'Maximum rating value',
    },
    precision: {
      control: 'select',
      options: [1, 0.5, 0.25],
      description: 'Step increment for rating (e.g., 0.5 for half stars, 0.25 for quarter stars)',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: 'Size of the rating component',
    },
    readOnly: {
      control: 'boolean',
      description: 'Whether the rating is read-only',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the rating is disabled',
    },
  },
  decorators: [
    (Story) => (
      <Box sx={{ p: 2 }}>
        <Story />
      </Box>
    ),
  ],
} satisfies Meta<typeof CustomRating>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: 0,
    name: "default-rating",
  },
  parameters: {
    docs: {
      description: {
        story: 'Default rating component with 5 stars. Use the controls to change the value.',
      },
    },
  },
};

export const WithDefaultValue: Story = {
  render: () => <CustomRating defaultValue={3} name="rating-with-default" />,
  parameters: {
    docs: {
      description: {
        story: 'Rating with initial default value of 3 stars. This is uncontrolled - the value only sets initial state.',
      },
    },
  },
};

export const Empty: Story = {
  args: {
    value: 0,
    name: "empty-rating",
  },
  parameters: {
    docs: {
      description: {
        story: 'Empty rating component ready for user input. Starts with no rating selected.',
      },
    },
  },
};

export const HalfRating: Story = {
  args: {
    name: "half-rating",
    value: 2.5,
    precision: 0.5,
  },
  parameters: {
    docs: {
      description: {
        story: 'Rating with half-star precision. Allows more granular ratings like 2.5, 3.5, etc. Use controls to adjust.',
      },
    },
  },
};

export const ReadOnly: Story = {
  args: {
    value: 4,
    readOnly: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Read-only rating for displaying existing ratings. User cannot change the value.',
      },
    },
  },
};

export const ReadOnlyHalfStar: Story = {
  args: {
    value: 3.5,
    precision: 0.5,
    readOnly: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Read-only rating displaying half-star values. Perfect for showing average ratings.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    value: 3,
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled rating component. User cannot interact with it but it appears faded.',
      },
    },
  },
};

export const SmallSize: Story = {
  args: {
    value: 4,
    size: 'small',
  },
  parameters: {
    docs: {
      description: {
        story: 'Small-sized rating component for compact layouts or mobile interfaces.',
      },
    },
  },
};

export const LargeSize: Story = {
  args: {
    value: 4,
    size: 'large',
  },
  parameters: {
    docs: {
      description: {
        story: 'Large-sized rating component for prominent display or touch-friendly interfaces.',
      },
    },
  },
};

export const TenStars: Story = {
  args: {
    value: 7,
    max: 10,
  },
  parameters: {
    docs: {
      description: {
        story: 'Rating with maximum of 10 stars instead of the default 5.',
      },
    },
  },
};

export const ThreeStars: Story = {
  args: {
    value: 2,
    max: 3,
  },
  parameters: {
    docs: {
      description: {
        story: 'Rating with maximum of 3 stars for simple satisfaction levels.',
      },
    },
  },
};

export const WithLabel: Story = {
  render: () => (
    <Stack spacing={1}>
      <Typography component="legend">Product Rating</Typography>
      <CustomRating defaultValue={4} precision={0.5} />
    </Stack>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Rating component with a descriptive label. Use Typography with component="legend" for accessibility.',
      },
    },
  },
};

export const CustomIcon: Story = {
  args: {
    value: 3,
    icon: <FavoriteIcon fontSize="inherit" />,
    emptyIcon: <FavoriteIcon fontSize="inherit" />,
  },
  parameters: {
    docs: {
      description: {
        story: 'Rating with custom heart icons instead of stars. Can use any Material-UI icon.',
      },
    },
  },
};

export const HighlightSelected: Story = {
  args: {
    value: 3,
    highlightSelectedOnly: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Only the selected icon is highlighted. All others remain empty.',
      },
    },
  },
};

export const WithFeedback: Story = {
  render: () => {
    const [value, setValue] = React.useState<number | null>(3);
    const [hover, setHover] = React.useState(-1);

    const labels: { [index: string]: string } = {
      1: 'Poor',
      2: 'Fair',
      3: 'Good',
      4: 'Very Good',
      5: 'Excellent',
    };

    return (
      <Stack spacing={2} alignItems="center">
        <CustomRating
          value={value}
          onChange={(event, newValue) => setValue(newValue)}
          onChangeActive={(event, newHover) => setHover(newHover)}
          size="large"
        />
        <Typography>
          {hover !== -1 ? labels[hover] : labels[value || 0]}
        </Typography>
      </Stack>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Rating with hover feedback showing text labels. Updates as user hovers over stars.',
      },
    },
  },
};

export const WithCount: Story = {
  render: () => (
    <Stack direction="row" spacing={1} alignItems="center">
      <CustomRating value={4.5} precision={0.5} readOnly />
      <Typography variant="body2" color="text.secondary">
        (234 reviews)
      </Typography>
    </Stack>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Rating display with review count. Common pattern for product or service ratings.',
      },
    },
  },
};
