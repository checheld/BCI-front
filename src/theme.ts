import { createTheme } from '@mui/material/styles';
import '@fontsource/roboto';

type ThemeSc = {
  colors: {
    main: string;
    mainLight: string;
    secondary: string;
    text: string;
    background: string;
  };
  breakpoints: {
    values: {
      xs: number;
      sm: number;
      md: number;
      lg: number;
      xl: number;
    };
    up: (key: string | number) => string;
    down: (key: string | number) => string;
    between: (start: string | number, end: string | number) => string;
  };
};

export const themeSc: ThemeSc = {
  colors: {
    main: '#1f2937',
    mainLight: '#75859d',
    secondary: '#0f6f01',
    text: '#1f2937',
    background: '#f0f2f5',
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
    up: key => `@media (min-width:${themeSc.breakpoints.values[key as keyof typeof themeSc.breakpoints.values]}px)`,
    down: key => `@media (max-width:${themeSc.breakpoints.values[key as keyof typeof themeSc.breakpoints.values] - 0.05}px)`,
    between: (start, end) => `@media (min-width:${themeSc.breakpoints.values[start as keyof typeof themeSc.breakpoints.values]}px) and (max-width:${themeSc.breakpoints.values[end as keyof typeof themeSc.breakpoints.values] - 0.05}px)`,
  },
};

/* eslint-disable @typescript-eslint/naming-convention */
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      900: '#0053CB',
      800: '#1565C0',
      700: '#1976D2',
      600: '#1E88E5',
      500: '#2196F3',
      400: '#42A5F5',
      300: '#64B5F6',
      200: '#90CAF9',
      100: '#BBDEFB',
      50: '#E3F2FD',
      main: '#2196F3',
    },
    error: {
      dark: '#C62828',
      main: '#E53935',
      light: '#FCE7E7',
    },
    warning: {
      dark: '#FFA000',
      main: '#FFC107',
    },
    success: {
      dark: '#02AF4A',
      main: '#00E676',
    },
    background: {
      default: '#FAFAFA',
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
    fontSize: 10,
    h1: {
      fontSize: '9.6rem', // 96px
    },
    h2: {
      fontSize: '6rem', // 60px
    },
    h3: {
      fontSize: '4.8rem', // 48px
    },
    h4: {
      fontSize: '3.4rem', // 34px
    },
    h5: {
      fontSize: '2.4rem', // 24px
    },
    h6: {
      fontSize: '2rem', // 20px
    },
    subtitle1: {
      fontSize: '1.6rem', // 16px
    },
    subtitle2: {
      fontSize: '1.4rem', // 14px
    },
    body1: {
      fontSize: '1.6rem', // 16px
    },
    body2: {
      fontSize: '1.4rem', // 14px
    },
    button: {
      fontSize: '1.4rem', // 14px
    },
    caption: {
      fontSize: '1.2rem', // 12px
    },
    overline: {
      fontSize: '1.2rem', // 12px
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
  components: {
    MuiAlert: {
      styleOverrides: {
        root: ({ ownerState }) => ({
          ...(ownerState.severity === 'info' && {
            backgroundColor: '#60a5fa',
            color: '#0d47a1',
            '& .MuiSvgIcon-root': {
              color: '#0d47a1',
            },
          }),
          ...(ownerState.severity === 'error' && {
            backgroundColor: '#FFE6E6',
            color: '#C62828',
            '& .MuiSvgIcon-root': {
              color: '#C62828',
            },
          }),
          ...(ownerState.severity === 'warning' && {
            backgroundColor: '#FFF3CD',
            color: '#856404',
            '& .MuiSvgIcon-root': {
              color: '#856404',
            },
          }),
          ...(ownerState.severity === 'success' && {
            backgroundColor: '#D4EDDA',
            color: '#155724',
            '& .MuiSvgIcon-root': {
              color: '#155724',
            },
          }),
          fontSize: '1.4rem',
        }),
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontSize: '1.4rem',
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          fontSize: '2.4rem',
        },
      },
    },
    MuiSvgIcon: {
      styleOverrides: {
        root: {
          fontSize: '2.4rem',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
        },
      },
    },
  },
});
/* eslint-enable @typescript-eslint/naming-convention */

export default theme;
