import * as React from 'react';
import Head from 'next/head';
import AuthLogin from '@/modules/Auth/AuthLogin';

const Signup = () => (
  <>
    <Head>
      <meta
        name='robots'
        content='nofollow, noindex, noimageindex, noarchive, nosnippet'
      />
      <link rel='icon' href='/favicon.ico' />
    </Head>
    <AuthLogin />
  </>
);

export default Signup;
