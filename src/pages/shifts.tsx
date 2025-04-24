import * as React from 'react';
import Head from 'next/head';
import PrivateViews from '@/modules/PrivateViews';
import Shifts from '@/modules/Shifts';

const ShiftsPage = () => {
  return (
    <PrivateViews>
      <Head>
        <title>Shifts - Current Week</title>
        <meta
          name='robots'
          content='nofollow, noindex, noimageindex, noarchive, nosnippet'
        />
        <link rel='icon' href='/favicon.ico' />
      </Head>
      <Shifts />
    </PrivateViews>
  );
};

export default ShiftsPage;
