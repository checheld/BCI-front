import * as React from 'react';
import Head from 'next/head';
import Employees from '@/modules/Employees';
import PrivateViews from '@/modules/PrivateViews';

const ChatsPage = () => (
  <PrivateViews>
    <Head>
      <meta
        name='robots'
        content='nofollow, noindex, noimageindex, noarchive, nosnippet'
      />
    </Head>
    <Employees />
  </PrivateViews>
);

export default ChatsPage;
