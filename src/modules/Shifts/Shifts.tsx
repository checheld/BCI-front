import * as React from 'react';
import {
  Typography,
  Container,
  Card,
  CircularProgress,
  Box,
} from '@mui/material';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import PrevIcon from '@mui/icons-material/ArrowCircleLeftOutlined';
import NextIcon from '@mui/icons-material/ArrowCircleRightOutlined';
import TodayIcon from '@mui/icons-material/Today';
import { format, addDays, startOfDay } from 'date-fns';
import * as Styled from './ShiftsStyles';
import PageContainer from '@/components/PageContainer';
import api from '@/services/api/admin';
import { useAdminStore } from '@/services/store/adminStore/AdminStoreContext';
import { type Iemployee } from '@/services/api/employee/employee.types';
import { type LocationShift, type AssignedShift } from '@/types/shift';
import ShiftScheduler from '@/modules/Shifts/ShiftScheduler/ShiftScheduler';
import ShiftModal from '@/modules/Shifts/ShiftScheduler/ShiftModal';
import { useScheduleStore } from '@/services/store/zustand/scheduleStore';
import { randomUUID } from 'crypto';
import { v4 } from 'uuid';

type ShiftForm = {
  id?: string;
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
  const {
    deleteShift,
    updateShift,
    addShift,
    setInitialScheduleFromLocations,
  } = useScheduleStore();
  const [currentDate, setCurrentDate] = React.useState(startOfDay(new Date()));
  const [employees, setEmployees] = React.useState<Iemployee[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [locationsShifts, setLocationsShifts] = React.useState<LocationShift[]>(
    []
  );

  const [isShiftModalOpen, setIsShiftModalOpen] = React.useState(false);
  const [modalInitialDate, setModalInitialDate] = React.useState<string | ''>(
    ''
  );
  const [modalInitialDay, setModalInitialDay] = React.useState<string | ''>('');
  const [modalLocationId, setModalLocationId] = React.useState<string | ''>('');

  const [shiftToEdit, setShiftToEdit] = React.useState<
    AssignedShift | undefined
  >(undefined);

  const companyId = company?.id ?? '';

  const fetchShiftsAndEmployees = React.useCallback(
    async (currentDate: Date) => {
      try {
        setIsLoading(true);
        const [shiftsData, employeesData] = await Promise.all([
          api.shift.get.weeklyByCompany(companyId, currentDate),
          api.employee.get(),
        ]);

        setLocationsShifts(shiftsData);
        setEmployees(employeesData);

        setInitialScheduleFromLocations(shiftsData);
      } catch (error) {
        if (error instanceof Error) {
          console.error('Failed to fetch locations shifts:', error.message);
        } else {
          console.error(
            'Failed to fetch locations shifts:',
            'An unknown error occurred'
          );
        }
      } finally {
        setIsLoading(false);
      }
    },
    [companyId]
  );

  const handleOpenShiftModal = (
    locationId: string,
    date: string,
    day: string
  ) => {
    setShiftToEdit(undefined);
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
    const employee = employees.find(
      (employee) => employee.id === shiftData.employeeId
    );

    try {
      setIsLoading(true);
      const id = shiftData?.id;
      if (id) {
        const updatedShift = await api.shift.put.update(shiftData);

        const assignedShift: AssignedShift = {
          assignmentId: updatedShift.id,
          staffId: shiftData.locationId,
          locationId: shiftData.locationId,
          employeeId: shiftData.employeeId,
          employeeName: `${employee?.firstName} ${employee?.lastName}`,
          employeePicture: employee?.picture || '',
          phoneNumber: employee?.phoneNumber || '',
          date: shiftData.date,
          startTime: String(shiftData.startTime),
          endTime: String(shiftData.endTime),
          name: shiftData.name,
        };

        updateShift(assignedShift);
      } else {
        const newShift = await api.shift.post.create(shiftData);

        const assignedShift: AssignedShift = {
          assignmentId: newShift.id,
          staffId: shiftData.locationId,
          locationId: shiftData.locationId,
          employeeId: shiftData.employeeId,
          employeeName: `${employee?.firstName} ${employee?.lastName}`,
          employeePicture: employee?.picture || '',
          phoneNumber: employee?.phoneNumber || '',
          date: shiftData.date,
          startTime: String(shiftData.startTime),
          endTime: String(shiftData.endTime),
          name: shiftData.name,
        };
        addShift(assignedShift);
        if (shiftData.id) {
        } else {
        }
      }

      handleCloseShiftModal();
    } catch (error) {
      console.error('Failed to create shift:', error);
      await fetchShiftsAndEmployees(currentDate);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteShift = async (assignmentId: string) => {
    try {
      deleteShift(assignmentId);
      await api.shift.delete(assignmentId);
    } catch (error) {
      console.error('Error deleting shift:', error);
      fetchShiftsAndEmployees(currentDate);
    }
  };

  const handleEditShift = (shift: AssignedShift) => {
    setShiftToEdit(shift);

    setModalLocationId(shift.locationId ?? '');
    setModalInitialDate(shift.date);
    setIsShiftModalOpen(true);
  };

  React.useEffect(() => {
    if (companyId && currentDate) {
      fetchShiftsAndEmployees(currentDate);
    }
  }, [companyId, fetchShiftsAndEmployees, currentDate]);

  return (
    <PageContainer margin='10rem 1.2rem 10rem 5rem'>
      <Container style={{ maxWidth: 'none' }}>
        <Styled.WeekNavigation>
          <Tooltip title='Prev Week'>
            <IconButton
              onClick={() => {
                setCurrentDate((prev) => addDays(prev, -7));
              }}
            >
              <PrevIcon sx={{ fontSize: '5rem' }} />
            </IconButton>
          </Tooltip>

          <Box textAlign='center'>
            <Typography variant='h4' sx={{ mb: '0.4rem' }}>
              Staff Shift Scheduler
            </Typography>
            <Tooltip title='Go to Today'>
              <Styled.TodayButton
                variant='outlined'
                onClick={() => {
                  setCurrentDate(new Date());
                }}
              >
                <TodayIcon sx={{ fontSize: '2rem' }} />
                Today
              </Styled.TodayButton>
            </Tooltip>
          </Box>

          <Tooltip title='Next Week'>
            <IconButton
              onClick={() => {
                setCurrentDate((prev) => addDays(prev, 7));
              }}
            >
              <NextIcon sx={{ fontSize: '5rem' }} />
            </IconButton>
          </Tooltip>
        </Styled.WeekNavigation>
        {/* <Card
          sx={{
            borderRadius: "0.4rem",
            boxShadow: "0 0.4rem 1.2rem rgba(0,0,0,0.1)",
            p: "0.4rem",
            position: "relative",
          }}
        > */}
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
            <ShiftScheduler
              locations={locationsShifts}
              currentDate={currentDate}
              onOpenShiftModal={handleOpenShiftModal}
              onDelete={handleDeleteShift}
              onEditShift={handleEditShift}
              onCreateShift={handleCreateShift}
              companyId={companyId}
            />
          </>
        )}
        {/* </Card> */}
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
        shift={shiftToEdit ?? undefined}
        locations={locationsShifts}
      />
    </PageContainer>
  );
};

export default ShiftsPage;
