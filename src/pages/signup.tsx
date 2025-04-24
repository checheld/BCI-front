import * as React from 'react';
import Head from 'next/head';
import AuthSignUp from '@/modules/Auth/AuthSignUp';

const Signup = () => (
  <>
    <Head>
      <meta
        name='robots'
        content='nofollow, noindex, noimageindex, noarchive, nosnippet'
      />
      <link rel='icon' href='/favicon.ico' />
    </Head>
    <AuthSignUp />
  </>
);

export default Signup;
