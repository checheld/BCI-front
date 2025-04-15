import * as React from 'react';
import Head from 'next/head';
import PrivateViews from '@/modules/PrivateViews';
import Shifts from '@/modules/Shifts';
import getCurrentWeekFormatted from '@/utils/generateWeek';
import ShiftScheduler from '@/components/ShiftScheduler/ShiftScheduler';

const ShiftsPage = () => {
  const currentWeek = getCurrentWeekFormatted();

  return (
    <PrivateViews>
      <Head>
        <title>Shifts - Current Week</title> {/* Updated title */}
        <meta
          name='robots'
          content='nofollow, noindex, noimageindex, noarchive, nosnippet'
        />
      </Head>
      <Shifts />
      
      {/* <ShiftScheduler /> */}
    </PrivateViews>
  );
};

export default ShiftsPage;