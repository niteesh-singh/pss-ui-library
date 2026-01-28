import React from "react";
import {
  RadioGroup,
  RadioGroupProps,
  FormControlLabel,
  Radio,
  RadioProps,
  FormControl,
  FormLabel,
  FormHelperText,
} from "@mui/material";

export interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface CustomRadioGroupProps extends Omit<
  RadioGroupProps,
  "children"
> {
  options: RadioOption[];
  label?: string;
  error?: boolean;
  helperText?: string;
  radioProps?: RadioProps;
}

export const CustomRadioGroup: React.FC<CustomRadioGroupProps> = ({
  options,
  label,
  error,
  helperText,
  radioProps,
  ...props
}) => {
  return (
    <FormControl error={error}>
      {label && <FormLabel>{label}</FormLabel>}
      <RadioGroup {...props}>
        {options.map((option) => (
          <FormControlLabel
            key={option.value}
            value={option.value}
            control={<Radio {...radioProps} />}
            label={option.label}
            disabled={option.disabled}
          />
        ))}
      </RadioGroup>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
};

CustomRadioGroup.displayName = 'CustomRadioGroup';
