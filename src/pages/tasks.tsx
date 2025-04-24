import * as React from 'react';
import Head from 'next/head';
import ClockList from '@/modules/ClockList';
import PrivateViews from '@/modules/PrivateViews';

const TasksPage = () => (
  <PrivateViews>
    <Head>
      <meta
        name='robots'
        content='nofollow, noindex, noimageindex, noarchive, nosnippet'
      />
      <link rel='icon' href='/favicon.ico' />
    </Head>
    <ClockList />
  </PrivateViews>
);

export default TasksPage;
