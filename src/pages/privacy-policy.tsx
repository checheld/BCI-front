import * as React from 'react';
import Head from 'next/head';
import { Box, Typography } from '@mui/material';
import PageContainer from '@/components/PageContainer';
import PrivateViews from '@/modules/PrivateViews';

const TermsPage = () => (
  <PrivateViews>
    <Head>
      <meta
        name='robots'
        content='nofollow, noindex, noimageindex, noarchive, nosnippet'
      />
      <link rel='icon' href='/favicon.ico' />
    </Head>
    <PageContainer margin='6rem'>
      <Box
        display='flex'
        justifyContent='center'
        alignItems='flex-start'
        sx={{ mt: '2rem' }}
      >
        <Typography variant='h4' sx={{ mr: '0.8rem' }}>
          Privacy Policy
        </Typography>

      </Box>
    </PageContainer>
  </PrivateViews>
);

export default TermsPage;
