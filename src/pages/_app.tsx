import * as React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { type AppProps } from 'next/app';
// import { useRouter } from 'next/router';
import '@fontsource/roboto';
import '../styles/global.css';
import { AdminStoreProvider } from '@/services/store/adminStore/AdminStoreContext';
import Layout from '@/modules/Layout';

const App = ({ Component, pageProps }: AppProps) => {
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
    <Layout>
      <AdminStoreProvider>
        <Component {...pageProps} />
      </AdminStoreProvider>
      <ToastContainer />
    </Layout>
  );
};

export default App;
