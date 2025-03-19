import * as React from 'react';
import Head from 'next/head';
import Tables from '@/modules/Tables';
import PrivateViews from '@/modules/PrivateViews';

const ChatsPage = () => (
  <PrivateViews>
    <Head>
      <meta
        name='robots'
        content='nofollow, noindex, noimageindex, noarchive, nosnippet'
      />
    </Head>
    <Tables />
  </PrivateViews>
);

export default ChatsPage;
