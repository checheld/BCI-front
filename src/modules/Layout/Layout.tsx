import * as React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v14-appRouter";
import * as Styled from "./LayoutStyles";
import theme from "@/theme";

const Layout = ({ children }) => (
  <Styled.LayoutContainer>
    <CssBaseline />
    <Styled.MainContentContainer>{children}</Styled.MainContentContainer>
  </Styled.LayoutContainer>
);

export default Layout;
