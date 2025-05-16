import * as React from 'react';
import Script from 'next/script';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { type AppProps } from 'next/app';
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
      {/* <iframe
        style={{
          height: '100vh', width: '100vw', position: 'fixed', top: 0, left: 0, zIndex: 9999,
        }}
        frameBorder='0'
        src='https://widget.botsonic.com/CDN/index.html?service-base-url=https%3A%2F%2Fapi-azure.botsonic.ai&token=fb20b3e1-c1e5-4d4c-a813-063c32a3dbda&base-origin=https%3A%2F%2Fbot.writesonic.com&instance-name=Botsonic&standalone=true&page-url=https%3A%2F%2Fbot.writesonic.com%2Fbots%2F7f4160b8-b7a9-40d4-8a24-eee0898e2c88%2Fconnect'
      /> */}
      {/* Botsonic script */}
      <Script
        id='botsonic-widget'
        strategy='afterInteractive'
        dangerouslySetInnerHTML={{
          __html: `
            (function (w, d, s, o, f, js, fjs) {
              w["botsonic_widget"] = o;
              w[o] =
                w[o] ||
                function () {
                  (w[o].q = w[o].q || []).push(arguments);
                };
              (js = d.createElement(s)), (fjs = d.getElementsByTagName(s)[0]);
              js.id = o;
              js.src = f;
              js.async = 1;
              fjs.parentNode.insertBefore(js, fjs);
            })(window, document, "script", "Botsonic", "https://widget.botsonic.com/CDN/botsonic.min.js");
            Botsonic("init", {
              serviceBaseUrl: "https://api-azure.botsonic.ai",
              token: "fb20b3e1-c1e5-4d4c-a813-063c32a3dbda",
            });
          `,
        }}
      />
    </Layout>
  );
};

export default App;
