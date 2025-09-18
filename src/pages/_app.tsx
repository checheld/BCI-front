import "@fontsource/roboto";
import Script from "next/script";
import { Flip, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { type AppProps } from "next/app";
import "../styles/global.css";
import { AdminStoreProvider } from "@/services/store/adminStore/AdminStoreContext";
import Layout from "@/modules/Layout";
import { CacheProvider, EmotionCache } from "@emotion/react";
import createEmotionCache from "@/lib/createEmotionCache";
import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { ThemeProvider as MuiThemeProvider, CssBaseline } from "@mui/material";
import theme from "@/theme";
import Head from "next/head";

const clientSideEmotionCache = createEmotionCache();

interface IAppProps extends AppProps {
  emotionCache?: EmotionCache;
}

const App = ({
  Component,
  pageProps,
  emotionCache = clientSideEmotionCache,
}: IAppProps) => {
  // const [shouldShowNavMenu, setShouldShowNavMenu] = React.useState(false);
  // const router = useRouter();

  // React.useEffect(() => {
  //   if (
  //     router.pathname !== '/login'
  //     && router.pathname !== '/signup'
  //   ) {
  //     setShouldShowNavMenu(true);
  //   } else {
  //     setShouldShowNavMenu(false);
  //   }
  // }, [router.pathname]);
  return (
    <CacheProvider value={emotionCache}>
      <StyledThemeProvider theme={theme}>
        <MuiThemeProvider theme={theme}>
          <Head>
            <meta
              name='viewport'
              content='initial-scale=1, width=device-width'
            />
          </Head>
          <Layout>
            <AdminStoreProvider>
              <Component {...pageProps} />
            </AdminStoreProvider>
          </Layout>
          <ToastContainer
            autoClose={1600}
            newestOnTop
            closeOnClick
            position='top-right'
            transition={Flip}
            //theme='dark'
            // toastStyle={{ marginTop: "60px" }}
          />
          {/* Botsonic script */}
        </MuiThemeProvider>
      </StyledThemeProvider>
    </CacheProvider>
  );
};

export default App;
