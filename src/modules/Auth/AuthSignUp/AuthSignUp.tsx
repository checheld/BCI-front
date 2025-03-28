import * as React from 'react';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import {
  Box,
  Link,
  Typography,
} from '@mui/material';
import UserDetails from './UserDetails';
import CompanyInfo from './CompanyInfo';
import withBeforeAuth from '@/services/hoc/withBeforeAuth';
import { type IcompanyDetails } from '@/services/api/company/company.types';
import PageContainer from '@/components/PageContainer';
import Spacer from '@/components/Spacer';

const AuthSignUp = () => {
  const [formStep, setFormStep] = React.useState(1);
  const [companyData, setCompanyData] = React.useState<IcompanyDetails>({
    name: '',
    description: '',
    timezone: '',
  });

  return (
    <PageContainer>
      <Box
        sx={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Box sx={{ position: 'relative' }}>
          <Typography
            variant='h4'
            sx={{
              position: 'absolute',
              top: '-7.2rem',
              left: '50%',
              transform: 'translateX(-50%)',
            }}
          >
            Create account
          </Typography>
          <Container maxWidth='sm' sx={{ width: '50rem' }}>
            <Card>
              {formStep === 1 && <CompanyInfo setFormStep={setFormStep} companyData={companyData} setCompanyData={setCompanyData} />}
              {formStep === 2 && <UserDetails companyData={companyData} />}

              <Typography variant='body2' sx={{ ml: '1.2rem' }}>
                Already have an account? <Link href='/login'>Log in</Link>
              </Typography>
              <Spacer size='m' />
            </Card>
          </Container>
        </Box>
      </Box>
    </PageContainer>
  );
};

export default withBeforeAuth(AuthSignUp);
