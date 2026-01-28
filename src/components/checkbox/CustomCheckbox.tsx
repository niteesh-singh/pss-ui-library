import React from "react";
import { Checkbox, CheckboxProps, FormControlLabel } from "@mui/material";

export interface CustomCheckboxProps extends CheckboxProps {
  label?: string;
}

export const CustomCheckbox: React.FC<CustomCheckboxProps> = ({
  label,
  ...props
}) => {
  if (label) {
    return <FormControlLabel control={<Checkbox {...props} />} label={label} />;
  }
  return <Checkbox {...props} />;
};

CustomCheckbox.displayName = 'CustomCheckbox';
