import React from 'react';
import { Button, ButtonProps } from '@mui/material';
import { styled } from '@mui/material/styles';

// Custom styled button with your branding
const StyledButton = styled(Button)(({ theme }) => ({
  borderRadius: '8px',
  textTransform: 'none',
  fontWeight: 600,
  padding: '10px 24px',
  boxShadow: 'none',
  '&:hover': {
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  },
}));

export interface CustomButtonProps extends ButtonProps {
  // Add any custom props here
  loading?: boolean;
}

export const CustomButton: React.FC<CustomButtonProps> = ({ 
  children, 
  loading,
  disabled,
  ...props 
}) => {
  return (
    <StyledButton 
      disabled={disabled || loading}
      {...props}
    >
      {loading ? 'Loading...' : children}
    </StyledButton>
  );
};

CustomButton.displayName = 'CustomButton';

// Create variant components
export const PrimaryButton: React.FC<CustomButtonProps> = (props) => (
  <CustomButton variant="contained" color="primary" {...props} />
);

export const SecondaryButton: React.FC<CustomButtonProps> = (props) => (
  <CustomButton variant="outlined" color="secondary" {...props} />
);

export const DangerButton: React.FC<CustomButtonProps> = (props) => (
  <CustomButton variant="contained" color="error" {...props} />
);
export const NativeButton: React.FC<CustomButtonProps> = (props) => (
<Button {...props}>{props.children}</Button>
);

PrimaryButton.displayName = 'PrimaryButton';
SecondaryButton.displayName = 'SecondaryButton';
DangerButton.displayName = 'DangerButton';
NativeButton.displayName = 'NativeButton';