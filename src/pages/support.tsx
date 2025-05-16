import * as React from 'react';
import Head from 'next/head';
import { Box, Typography } from '@mui/material';
import PageContainer from '@/components/PageContainer';
import PrivateViews from '@/modules/PrivateViews';

const SupportPage = () => (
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
          Support
        </Typography>
        <iframe
          style={{
            margin: '10rem',
            height: '90vh',
            width: '100vw',
            position: 'fixed',
            top: 0,
            left: 0,
            zIndex: 9999,
          }}
          frameBorder='0'
          src='https://widget.botsonic.com/CDN/index.html?service-base-url=https%3A%2F%2Fapi-azure.botsonic.ai&token=fb20b3e1-c1e5-4d4c-a813-063c32a3dbda&base-origin=https%3A%2F%2Fbot.writesonic.com&instance-name=Botsonic&standalone=true&page-url=https%3A%2F%2Fbot.writesonic.com%2Fbots%2F7f4160b8-b7a9-40d4-8a24-eee0898e2c88%2Fconnect'
        />
      </Box>
    </PageContainer>
  </PrivateViews>
);

export default SupportPage;
