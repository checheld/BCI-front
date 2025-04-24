import * as React from 'react';
import Head from 'next/head';
import Places from '@/modules/Places';
import PrivateViews from '@/modules/PrivateViews';

const PlacesPage = () => (
  <PrivateViews>
    <Head>
      <meta
        name='robots'
        content='nofollow, noindex, noimageindex, noarchive, nosnippet'
      />
      <link rel='icon' href='/favicon.ico' />
    </Head>
    <Places />
  </PrivateViews>
);

export default PlacesPage;
