import React from "react";
import {
  Select,
  SelectProps,
  MenuItem,
  FormControl,
  InputLabel,
  FormHelperText,
} from "@mui/material";

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

export interface CustomSelectProps extends Omit<SelectProps, "children"> {
  options: SelectOption[];
  label?: string;
  error?: boolean;
  helperText?: string;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  options,
  label,
  error,
  helperText,
  ...props
}) => {
  return (
    <FormControl fullWidth error={error}>
      {label && <InputLabel>{label}</InputLabel>}
      <Select {...props} label={label}>
        {options.map((option) => (
          <MenuItem
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </MenuItem>
        ))}
      </Select>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
};

CustomSelect.displayName = 'CustomSelect';
