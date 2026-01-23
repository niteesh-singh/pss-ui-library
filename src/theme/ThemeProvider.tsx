import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
    palette: {
        primary: {
            main: "#52f152",
        },
        error: {
            main: "#d32f2f",
        },
    },
    typography: {
        fontFamily: "'Roboto', cursive, sans-serif",
    },
    components: {
        MuiSelect: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                },
            },
        },
        MuiFormControl: {
            styleOverrides: {
                root: {
                    marginTop: 8,
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    border: '1px solid black',
                }
            },
        },
        MuiLinearProgress: {
            styleOverrides: {
                root: { height: 10, borderRadius: 5 }
            }
        }
    },
});
