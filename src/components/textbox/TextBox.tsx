import React from "react";
import { TextField, TextFieldProps } from "@mui/material"


export const CustomTextBox: React.FC<TextFieldProps> = (props) => {
    return (
        <TextField
            {...props}
        />
    );
}

CustomTextBox.displayName = 'CustomTextBox';

