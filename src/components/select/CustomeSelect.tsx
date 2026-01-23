import React from 'react';
import { Select, MenuItem, type SelectProps, FormControl, type SelectChangeEvent } from "@mui/material";
type Option = {
  value: number | string;
  label: string;
}

type SelectProp = SelectProps<number | string> & {
  options: Option[];
  onChange:  (event: SelectChangeEvent<number | string>) => void;
  placeholder: string
}

export const CustomSelect =  ({ options, ...props }: SelectProp) => {
  console.log(props);
  return (
    <>
    <FormControl variant="standard"  sx={{ m: 1, minWidth: 200 }}>
    <Select
      {...props}
      displayEmpty
      renderValue={(selected) => {
        if (selected === "") {
          return <em>{props.placeholder ?? "None"}</em>;
        }
        return options.find(o => o.value === selected)?.label;
      }}
    >
      {
        options.map((item) => <MenuItem key={item.value} value={item.value}>{item.label}</MenuItem>)
      }
    </Select>
    </FormControl>
      </>
  );
}
