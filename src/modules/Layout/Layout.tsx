import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v14-appRouter';
import * as Styled from './LayoutStyles';
import theme from '@/theme';

const Layout = ({ children }) => (
  <Styled.LayoutContainer>
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Styled.MainContentContainer>{children}</Styled.MainContentContainer>
      </ThemeProvider>
    </AppRouterCacheProvider>
  </Styled.LayoutContainer>
);

export default Layout;
