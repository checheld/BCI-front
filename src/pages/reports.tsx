import * as React from 'react';
import Head from 'next/head';
import Reports from '@/modules/Reports';
import PrivateViews from '@/modules/PrivateViews';

const ReportsPage = () => (
  <PrivateViews>
    <Head>
      <meta
        name='robots'
        content='nofollow, noindex, noimageindex, noarchive, nosnippet'
      />
      <link rel='icon' href='/favicon.ico' />
    </Head>
    <Reports />
  </PrivateViews>
);

export default ReportsPage;
