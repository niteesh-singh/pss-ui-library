import React from "react";
import { Autocomplete, AutocompleteProps, TextField } from "@mui/material";

export interface CustomAutocompleteProps<T> extends Omit<
  AutocompleteProps<T, false, false, false>,
  "renderInput"
> {
  label?: string;
  placeholder?: string;
  error?: boolean;
  helperText?: string;
}

export const CustomAutocomplete = <T,>({
  label,
  placeholder,
  error,
  helperText,
  ...props
}: CustomAutocompleteProps<T>) => {
  return (
    <Autocomplete
      {...props}
      sx={{ width: 300 }}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          placeholder={placeholder}
          error={error}
          helperText={helperText}
        />
      )}
    />
  );
};

CustomAutocomplete.displayName = 'CustomAutocomplete';
