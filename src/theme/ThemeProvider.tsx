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
        },
        MuiRating: {
            styleOverrides: {
                iconFilled: {
                    color: "#ff6d75",
                },
                iconHover: {
                    color: "#3dff43",
                },
            },
        },
        MuiToolbar: {
            styleOverrides: {
                root: {
                    '& .MuiBox-root': {
                        justifyContent: 'space-between',
                    }
                }
            }
        },
        MuiTableBody:{
            styleOverrides:{
                root:{
                    '& .MuiTableRow-root:nth-of-type(odd)': {
                        backgroundColor: '#f5f5f5',
                    }
                }
            }
        }
    },
});
