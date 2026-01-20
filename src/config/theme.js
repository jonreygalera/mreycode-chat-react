import {createTheme} from '@mui/material';
import { grey } from '@mui/material/colors';

export const themeLight = createTheme(({
  palette: {
    mode: 'light',
    primary: {
      main: '#E53935'
    },
    secondary: {
      main: '#D63535',
    },
    tertiary: {
      main: '#FF6969'
    },
    quaternary: {
      main: '#DFDFDF'
    },
    info: {
      main: '#61A3E5'
    },
    warning: {
      main: '#edce2a'
    },
    error: {
      main: '#D32F2F'
    },
    success: {
      main: '#03C04A'
    },
    neutral: {
      main: '#fff'
    },
    icon: {
      main: '#757575'
    },
    text: {
      main: '#4E4E4E'
    },
    background: {
      default: '#F9F9F9',
      paper: '#F9F9F9',
    },
  },
  shadows: Array(25).fill('none'),
  spacing: 8,
  typography: {
    fontSize: 11,
    color: '#595959',
    fontFamily: [
      'Poppins'
    ].join(','),
    at: {
      fontSize: 18,
      color: '#000',
      fontStyle: 'bold'
    },
    h2: {
      fontFamily: 'Poppins',
      fontWeight: 700,
      fontSize: '50px',
    },
    h3: {
      fontFamily: 'Poppins',
      fontWeight: 700,
      fontSize: '35px',
    },
    h3l: {
      fontFamily: 'Poppins',
      fontWeight: 400,
      fontSize: '35px',
    },
    h4: {
      fontFamily: 'Poppins',
      fontWeight: 700,
      fontSize: '24px',
    },
    h4l: {
      fontFamily: 'Poppins',
      fontWeight: 300,
      fontSize: '24px',
    },
    h5: {
      fontFamily: 'Poppins',
      fontWeight: 700,
      fontSize: '19px',
    },
    h6: {
      fontFamily: 'Poppins',
      fontWeight: 700,
      fontSize: '16px',
    },
    description: {
      fontFamily: 'Poppins',
      fontWeight: 300,
      fontSize: '14px',
    },
  },
  components: {
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          fontSize: '11px',
          borderRadius: '15px',
          padding: '10px',
          margin: '0 5px 0 0'
        },
      }
    },
    MuiTextField: {
      defaultProps: {
        size: 'small',
        fullWidth: true,
        variant: 'outlined'
      },
      styleOverrides: {
        root: {
          '.MuiOutlinedInput-root': {
            borderRadius: '10px',
            minHeight: '37px',
            gap: '5px',
          },
        }
      }
    },
    MuiChip: {
      defaultProps: {
        size: 'small',
        variant: 'outlined',
      },
    },
    MuiIcon: {
      defaultProps: {
        fontSize: 'inherit',
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          '.MuiPaper-outlined': {
            borderRadius: '20px',
            padding: '40px',
            backgroundColor: ''
          },
        }
      }
    },
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          '-ms-overflow-style': '-ms-autohiding-scrollbar',
          '--scrollbarBG': 'transparent',
          '--thumbBG': grey[500],
        },
        body: {
          scrollbarWidth: 'thin',
          scrollbarColor: 'var(--thumbBG) var(--scrollbarBG)'
        },
        '*::-webkit-scrollbar-track': {
          background: 'var(--scrollbarBG)'
        },
        '*::-webkit-scrollbar-thumb': {
          backgroundColor: 'var(--thumbBG)',
          borderRadius: '6px',
          border: '3px solid #000'
        },
        '*::-webkit-scrollbar-corner': {
          background: 'transparent',
        },
        '*::-webkit-scrollbar': {
          width: '11px',
          height: '11px',
        },
      }
    }
  },
}));


export const themeDark  = createTheme(({
  palette: {
    mode: 'dark',
    primary: {
      main: '#E53935'
    },
    secondary: {
      main: '#E06C6C',
    },
    tertiary: {
      main: '#FF6969'
    },
    quaternary: {
      main: '#4F4F4F'
    },
    info: {
      main: '#61a3e5'
    },
    warning: {
      main: '#edce2a'
    },
    error: {
      main: '#D32F2F'
    },
    success: {
      main: '#03C04A'
    },
    neutral: {
      main: '#ffffff'
    },
    icon: {
      main: '#A9A9A9'
    },
    text: {
      main: '#ACACAC'
    },
    background: {
      default: '#1c2833',
      paper: '#28333d',
    },
  },
  spacing: 8,
  shadows: Array(25).fill('none'),
  typography: {
    fontSize: 11,
    color: '#A9A9A9',
    fontFamily: [
      'Poppins'
    ].join(','),
    at: {
      fontSize: 18,
      color: '#FFF',
      fontStyle: 'bold'
    },
    h2: {
      fontFamily: 'Poppins',
      fontWeight: 700,
      fontSize: '50px',
    },
    h3: {
      fontFamily: 'Poppins',
      fontWeight: 700,
      fontSize: '35px',
    },
    h3l: {
      fontFamily: 'Poppins',
      fontWeight: 400,
      fontSize: '35px',
    },
    h4: {
      fontFamily: 'Poppins',
      fontWeight: 700,
      fontSize: '24px',
    },
    h4l: {
      fontFamily: 'Poppins',
      fontWeight: 300,
      fontSize: '24px',
    },
    h5: {
      fontFamily: 'Poppins',
      fontWeight: 700,
      fontSize: '19px',
    },
    h6: {
      fontFamily: 'Poppins',
      fontWeight: 700,
      fontSize: '16px',
    },
    description: {
      fontFamily: 'Poppins',
      fontWeight: 300,
      fontSize: '14px',
    },
  },
  components: {
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          fontSize: '11px',
          borderRadius: '15px',
          padding: '10px',
          margin: '0 5px 0 0'
        },
      }
    },
    MuiTextField: {
      defaultProps: {
        size: 'small',
        fullWidth: true,
        variant: 'outlined'
      },
      styleOverrides: {
        root: {
          '.MuiOutlinedInput-root': {
            borderRadius: '10px',
            minHeight: '37px',
            gap: '5px',
          },
        }
      }
    },
    MuiChip: {
      defaultProps: {
        size: 'small',
        variant: 'outlined',
      },
    },
    MuiIcon: {
      defaultProps: {
        fontSize: 'inherit',
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          '.MuiPaper-outlined': {
            borderRadius: '20px',
            padding: '40px',
          },
        }
      }
    },
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          '-ms-overflow-style': '-ms-autohiding-scrollbar',
          '--scrollbarBG': 'transparent',
          '--thumbBG': grey[500],
        },
        body: {
          scrollbarWidth: 'thin',
          scrollbarColor: 'var(--thumbBG) var(--scrollbarBG)'
        },
        '*::-webkit-scrollbar-track': {
          background: 'var(--scrollbarBG)'
        },
        '*::-webkit-scrollbar-thumb': {
          backgroundColor: 'var(--thumbBG)',
          borderRadius: '6px',
          border: '3px solid #000'
        },
        '*::-webkit-scrollbar-corner': {
          background: 'transparent',
        },
        '*::-webkit-scrollbar': {
          width: '11px',
          height: '11px',
        },
      }
    }
  },
}));