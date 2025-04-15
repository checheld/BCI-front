import * as React from 'react';
import {
  Typography,
  Container,
  Card,
} from '@mui/material';
import PageContainer from '@/components/PageContainer';
import api from '@/services/api/admin';
import { useAdminStore } from '@/services/store/adminStore/AdminStoreContext';
import ShiftScheduler from '@/components/ShiftScheduler/ShiftScheduler';

interface LocationShift {
  address: string;
  city: string;
  company_id: {
    _id: string;
    name: string;
    description: string;
    timezone: string;
    created_at: string;
    __v: number;
  };
  country: string;
  created_at: string;
  lat: string;
  lng: string;
  name: string;
  shifts: any[]; 
}

const ShiftsPage = () => {
  const { company } = useAdminStore();
  const [isLoading, setIsLoading] = React.useState(true);
  const [locationsShifts, setLocationsShifts] = React.useState<LocationShift[]>([]);
  const companyId = company?.id ?? '';

  const getWeeklyShifts = async () => {
    try {
      setIsLoading(true);
      const lists: any = await api.shift.get.weeklyByCompany(companyId);
      setLocationsShifts(lists);
    } catch (error) {
      if (error instanceof Error) {
        console.error('Failed to fetch locations shifts:', error.message);
      } else {
        console.error('Failed to fetch locations shifts:', 'An unknown error occurred');
      }
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    if (companyId) {
      getWeeklyShifts();
    }
  }, [companyId]);

  return (
    <PageContainer margin='10rem'>
      <Typography variant='h4' textAlign='center' sx={{ mb: 2 }}>
        Staff Shift Scheduler
      </Typography>
      <Container  sx={{ minWidth: '80rem' }}>
       
        <Card
          sx={{
            borderRadius: 2,
            boxShadow: '0 .2rem 1rem rgba(0,0,0,0.1)',
            p: 2,
          }}
        >
        <ShiftScheduler locations={locationsShifts} />
        </Card>
      </Container>
    </PageContainer>
  );
};

export default ShiftsPage;
