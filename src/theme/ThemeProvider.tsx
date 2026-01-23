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
  components: {
    MuiSelect: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: "14px",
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
  },
});
