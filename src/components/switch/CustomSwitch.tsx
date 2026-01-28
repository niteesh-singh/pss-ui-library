import React from "react";
import { Switch, SwitchProps, FormControlLabel } from "@mui/material";

export interface CustomSwitchProps extends SwitchProps {
  label?: string;
}

export const CustomSwitch: React.FC<CustomSwitchProps> = ({
  label,
  ...props
}) => {
  if (label) {
    return <FormControlLabel control={<Switch {...props} />} label={label} />;
  }
  return <Switch {...props} />;
};

CustomSwitch.displayName = 'CustomSwitch';