import * as React from 'react';
import Head from 'next/head';
import Employees from '@/modules/Employees';
import PrivateViews from '@/modules/PrivateViews';

const StaffPage = () => (
  <PrivateViews>
    <Head>
      <meta
        name='robots'
        content='nofollow, noindex, noimageindex, noarchive, nosnippet'
      />
      <link rel='icon' href='/favicon.ico' />
    </Head>
    <Employees />
  </PrivateViews>
);

export default StaffPage;
