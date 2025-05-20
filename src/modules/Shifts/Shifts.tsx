import * as React from 'react';
import {
  Typography,
  Container,
  Card,
  CircularProgress,
  Box,
} from '@mui/material';
import {
  format, addDays,
} from 'date-fns';
import * as styled from './ShiftsStyles';
import PageContainer from '@/components/PageContainer';
import api from '@/services/api/admin';
import { useAdminStore } from '@/services/store/adminStore/AdminStoreContext';
import { type Iemployee } from '@/services/api/employee/employee.types';
import { type LocationShift, type AssignedShift } from '@/types/shift';
import ShiftScheduler from '@/modules/Shifts/ShiftScheduler/ShiftScheduler';
import ShiftModal from '@/modules/Shifts/ShiftScheduler/ShiftModal';

type ShiftForm = {
  name: string;
  employeeId: string;
  locationId: string;
  date: string;
  dayOfWeek: string;
  startTime: Date;
  endTime: Date;
  companyId: string;
};

const ShiftsPage = () => {
  const { company } = useAdminStore();
  const [currentDate, setCurrentDate] = React.useState(new Date());
  const [employees, setEmployees] = React.useState<Iemployee[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [locationsShifts, setLocationsShifts] = React.useState<LocationShift[]>([]);

  const [isShiftModalOpen, setIsShiftModalOpen] = React.useState(false);
  const [modalInitialDate, setModalInitialDate] = React.useState<string | ''>('');
  const [modalInitialDay, setModalInitialDay] = React.useState<string | ''>('');
  const [modalLocationId, setModalLocationId] = React.useState<string | ''>('');

  const [shiftToEdit, setShiftToEdit] = React.useState<AssignedShift | undefined>(undefined);

  const companyId = company?.id ?? '';

  const fetchShiftsAndEmployees = React.useCallback(async (currentDate) => {
    try {
      setIsLoading(true);
      const [shiftsData, employeesData] = await Promise.all([
        api.shift.get.weeklyByCompany(companyId, currentDate),
        api.employee.get(),
      ]);
      setLocationsShifts(shiftsData);
      setEmployees(employeesData);
    } catch (error) {
      if (error instanceof Error) {
        console.error('Failed to fetch locations shifts:', error.message);
      } else {
        console.error('Failed to fetch locations shifts:', 'An unknown error occurred');
      }
    } finally {
      setIsLoading(false);
    }
  }, [companyId]);

  const handleOpenShiftModal = (locationId: string, date: string, day: string) => {
    console.log({ locationId, date });
    setModalLocationId(locationId);
    setModalInitialDate(date);
    setModalInitialDay(day);
    setIsShiftModalOpen(true);
  };

  const handleCloseShiftModal = () => {
    setIsShiftModalOpen(false);
    setModalInitialDate('');
    setModalInitialDay('');
    setModalLocationId('');
  };

  const handleCreateShift = async (shiftData: ShiftForm) => {
    try {
      console.log('Creating shift with data:', shiftData);
      setIsLoading(true);
      await api.shift.post.create(shiftData);
      await fetchShiftsAndEmployees(currentDate);
      handleCloseShiftModal();
    } catch (error) {
      console.error('Failed to create shift:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteShift = async (assignmentId: string) => {
    try {
      await api.shift.delete(assignmentId);
      fetchShiftsAndEmployees(currentDate);
    } catch (error) {
      console.error('Error deleting shift:', error);
    }
  };

  const handleEditShift = (shift: AssignedShift) => {
    console.log('Editando turno:', shift);
    setShiftToEdit(shift);
    setModalLocationId(shift.staffId);
    setModalInitialDate(shift.date);
    setIsShiftModalOpen(true);
  };

  React.useEffect(() => {
    if (companyId && currentDate) {
      fetchShiftsAndEmployees(currentDate);
    }
  }, [companyId, fetchShiftsAndEmployees, currentDate]);

  return (
    <PageContainer margin='10rem 0'>
      <Typography variant='h4' textAlign='center' sx={{ mb: '0.4rem' }}>
        Staff Shift Scheduler
      </Typography>
      <Container style={{ maxWidth: 'none' }}>
        <Card
          sx={{
            borderRadius: '0.4rem',
            boxShadow: '0 0.4rem 1.2rem rgba(0,0,0,0.1)',
            p: '0.4rem',
            position: 'relative',
          }}
        >
          {isLoading ? (
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '30rem',
              }}
            >
              <CircularProgress />
            </Box>
          ) : (
            <>
              <styled.WeekNavigation>
                <button onClick={() => {
                  setCurrentDate(prev => addDays(prev, -7));
                }}>Previous</button>
                <styled.WeekLabel>{`Week of ${format(currentDate, 'MMMM d, yyyy')}`}</styled.WeekLabel>
                <button onClick={() => {
                  setCurrentDate(prev => addDays(prev, 7));
                }}>Next</button>
              </styled.WeekNavigation>
              <ShiftScheduler
                locations={locationsShifts}
                currentDate={currentDate}
                onOpenShiftModal={handleOpenShiftModal}
                onDelete={handleDeleteShift}
                onEditShift={handleEditShift}
              />
            </>

          )}
        </Card>
      </Container>
      <ShiftModal
        open={isShiftModalOpen}
        onClose={handleCloseShiftModal}
        onSubmit={handleCreateShift}
        employees={employees}
        companyId={companyId}
        locationId={modalLocationId}
        initialDate={modalInitialDate}
        initialDay={modalInitialDay}
        shift={shiftToEdit}
        locations={locationsShifts}
      />
    </PageContainer>
  );
};

export default ShiftsPage;
