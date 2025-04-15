import * as React from 'react';
import {
  Typography,
  Container,
  Card,
} from '@mui/material';
import PageContainer from '@/components/PageContainer';
import { ClockListModal } from '@/components/ClockListModal';
import api from '@/services/api/admin';
import { useAdminStore } from '@/services/store/adminStore/AdminStoreContext';
import ShiftScheduler from '@/components/ShiftScheduler/ShiftScheduler';
type ClockListFormData = {
  id?: string;
  companyId: string;
  shiftId: string;
  items: Array<{ label: string }>;
  enabled: boolean;
  header: string;
  body: string;
  footer: string;
  button: string;
  sections: string;
};

type ShiftOption = {
  value: string;
  label: string;
};

type ClockList = {
  id: string;
  companyId: string;
  shiftId: string;
  items: Array<{ label: string }>;
  enabled: boolean;
  header: string;
  body: string;
  footer: string;
  button: string;
  sections: string;
};

const formatTime = (timeString: string | Date) => {
  const date = typeof timeString === 'string' ? new Date(timeString) : timeString;

  if (Number.isNaN(date.getTime())) {
    console.error('Invalid date:', timeString);
    return 'Invalid Date';
  }

  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const ClockListPage = () => {
  const { company } = useAdminStore();
  const [isLoading, setIsLoading] = React.useState(true);
  const [clockLists, setClockLists] = React.useState<ClockList[]>([]);
  const [shiftOptions, setShiftOptions] = React.useState<ShiftOption[]>([]);

  const companyId = company?.id ?? '';

  const fetchShiftOptions = async () => {
    try {
      const shifts = await api.shift.get.byCompany(companyId);
      const options = shifts.map(shift => ({
        value: shift.id,
        label: `${shift.name} (${formatTime(shift.startTime)} - ${formatTime(shift.endTime)})`,
      }));
      setShiftOptions(options);
    } catch (error) {
      if (error instanceof Error) {
        console.error('Failed to fetch shifts:', error.message);
      } else {
        console.error('Failed to fetch shifts:', 'An unknown error occurred');
      }

      setShiftOptions([]);
    }
  };

  const getClockLists = async () => {
    try {
      setIsLoading(true);
      await fetchShiftOptions();
      const lists: ClockList[] = await api.clockList.get.byCompany(companyId);
      setClockLists(lists);
    } catch (error) {
      if (error instanceof Error) {
        console.error('Failed to fetch clock lists:', error.message);
      } else {
        console.error('Failed to fetch clock lists:', 'An unknown error occurred');
      }
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    if (companyId) {
      getClockLists();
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
        <ShiftScheduler />
        </Card>
      </Container>
    </PageContainer>
  );
};

export default ClockListPage;
