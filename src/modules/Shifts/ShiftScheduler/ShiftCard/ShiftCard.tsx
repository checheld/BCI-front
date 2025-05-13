import * as React from 'react';
import { Draggable } from 'react-beautiful-dnd';
import {
  Avatar, Typography, IconButton,
  Menu, MenuItem,
} from '@mui/material';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AccessTimeFilledIcon from '@mui/icons-material/AccessTimeFilled';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import VisibilityIcon from '@mui/icons-material/Visibility';
import QueueIcon from '@mui/icons-material/QueueOutlined';
import DashboardIcon from '@mui/icons-material/DashboardOutlined';
import AddIcon from '@mui/icons-material/AddOutlined';
import TimelapseIcon from '@mui/icons-material/Timelapse';
import { differenceInMinutes } from 'date-fns';
import moment from 'moment';
import * as styled from './ShiftCardStyles';
import { type AssignedShift, type ClockInOutData } from '@/types/shift';
import { timeStringToDate } from '@/utils/timeStringToDate';
import { getShiftBasicStatusColor } from '@/utils/statusColorShifts';

enum ShiftStatus {
  Late = 'late',
  Clockin = 'clockin',
  Ontime = 'ontime',
}

 type ShiftCardProps = {
   shift: AssignedShift;
   index: number;
   weeklyHoursAccumulated?: Record<string, number>;
   onDelete: (assignmentId: string) => void;
   onEdit?: (shift: AssignedShift) => void;
 };

const getShiftStatusInfo = (shift: AssignedShift): { status?: ShiftStatus; onTimeDifferenceText?: string } => {
  const today = moment().format('YYYY-MM-DD');
  const shiftDate = moment(shift.date).format('YYYY-MM-DD');
  const isTodayOrEarlier = moment(shiftDate).isSameOrBefore(today);
  const shiftStartTime = moment(`${shiftDate} ${shift.startTime}`, 'YYYY-MM-DD HH:mm');
  const hasStartTimePassed = moment().isSameOrAfter(shiftStartTime);
  const clockIn = shift.clockIn;
  const clockOut = shift.clockOut;
  let status: ShiftStatus | undefined;
  let onTimeDifferenceText: string | undefined;

  getShiftBasicStatusColor('clockin', shift);

  if (isTodayOrEarlier && shift.clockIn && clockIn && Object.keys(clockIn).length > 0) {
    status = ShiftStatus.Ontime;
    onTimeDifferenceText = ShiftStatus.Ontime;

    if (!clockIn && !clockOut) {
      status = ShiftStatus.Late;
      onTimeDifferenceText = ShiftStatus.Late;
    } else if (clockIn && clockOut) {
      const clockInDiff = clockIn.differenceMinutes === undefined ? 0 : clockIn.differenceMinutes;
      const clockOutDiff = clockOut.differenceMinutes === undefined ? 0 : clockOut.differenceMinutes;
      console.log({
        clockOutDiff,
        clockInDiff,
      });
      if (clockInDiff > 0 && clockOutDiff < 0) {
        status = ShiftStatus.Late;
        onTimeDifferenceText = 'Late';
      }
    }

    // if (!clockIn) {
    //   status = ShiftStatus.Late;
    // } else if (clockIn && !clockOut) {

    //   status = ShiftStatus.Clockin;
    //   const isBeforeToday = moment(shiftDate).isBefore(today);
    //   if (isBeforeToday) {
    //     onTimeDifferenceText = 'Didn\'t clock out.';
    //   } else if (clockIn.differenceMinutes !== undefined && clockIn.differenceMinutes > 0) {
    //     onTimeDifferenceText = `Late: ${clockIn.differenceMinutes}m`;
    //   } else if (clockIn.differenceMinutes !== undefined) {
    //     onTimeDifferenceText = `On-time: ${Math.abs(clockIn.differenceMinutes)}m`;
    //   }

    // } else if (clockIn && clockOut) {
    //   status = ShiftStatus.Ontime;
    //   const clockInDiff = clockIn.differenceMinutes;
    //   const clockOutDiff = clockOut.differenceMinutes;

    //   if (clockInDiff !== undefined && clockInDiff > 0) {
    //     onTimeDifferenceText = `Clock In Late: ${clockInDiff}m`;
    //   } else if (clockOutDiff !== undefined && clockOutDiff < 0) {
    //     onTimeDifferenceText = `Clock Out Early: ${Math.abs(clockOutDiff)}m`;
    //   } else {
    //     onTimeDifferenceText = 'On-time';
    //   }
    // }
  } else if (isTodayOrEarlier && hasStartTimePassed) {
    status = ShiftStatus.Late;
    onTimeDifferenceText = ShiftStatus.Late;
  }

  return { status, onTimeDifferenceText };
};

const getStatusText = (status: ShiftStatus | undefined): string => {
  switch (status) {
    case ShiftStatus.Late: {
      return 'Late';
    }

    case ShiftStatus.Clockin: {
      return 'Clocking In';
    }

    case ShiftStatus.Ontime: {
      return 'On Time';
    }

    default: {
      return 'No Status';
    }
  }
};

const ShiftCard = ({ shift, index, weeklyHoursAccumulated, onDelete, onEdit }: ShiftCardProps) => {
  const handleEdit = () => {
    // TODO: Implement shift editing logic (e.g., open a modal)
    console.log('Editing shift:', shift);
    if (onEdit) {
      onEdit(shift);
    }
  };

  const handleInternalDelete = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    handleMenuClose();
    onDelete(shift.assignmentId);
  };

  const openWhatsApp = (phoneNumber: string | undefined) => {
    handleMenuClose();
    if (phoneNumber) {
      const whatsappUrl = `https://wa.me/${phoneNumber}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleViewMore = () => {
    console.log('View more for shift:', shift);
    // TODO: Implement view more logic (e.g., open a detailed view modal)
  };

  const [anchorEl, setAnchorEl] = React.useState<HTMLElement | undefined >(undefined);
  const openMenu = Boolean(anchorEl);
  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(undefined);
  };

  // Calculate the difference in hours and minutes for the shift duration
  const startTimeDate = timeStringToDate(shift.startTime);
  const endTimeDate = timeStringToDate(shift.endTime);
  const totalMinutes = differenceInMinutes(endTimeDate, startTimeDate);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  const today = moment().format('YYYY-MM-DD');
  const shiftDate = moment(shift.date).format('YYYY-MM-DD');
  const isAfter = moment(shiftDate).isAfter(today);

  const clockIn: ClockInOutData | undefined = shift.clockIn;
  const clockOut: ClockInOutData | undefined = shift.clockOut;

  const { status, onTimeDifferenceText } = React.useMemo(() => getShiftStatusInfo(shift), [shift]);
  const statusText = React.useMemo(() => getStatusText(status), [status]);

  const getStatusColor = (status: ShiftStatus | undefined, onTimeDifferenceText: string | undefined): string => {
    if (status === ShiftStatus.Late) {
      return '#b71c1c';
    }

    if (onTimeDifferenceText?.startsWith('Late')) {
      return '#f44336';
    }

    if (onTimeDifferenceText?.startsWith('Clock Out Early')) {
      return '#f44336';
    }

    return '#1b5e20';
  };

  // Get the accumulated weekly hours for this employee
  const employeeWeeklyTotalMinutes = shift.employeeId && weeklyHoursAccumulated
    ? weeklyHoursAccumulated[shift.employeeId] || 0
    : 0; // 0 if no employee assigned

  shift.weeklyHoursAccumulated = employeeWeeklyTotalMinutes;

  console.log({ shift });

  return (
    <Draggable draggableId={shift.assignmentId} index={index}>
      {(provided, snapshot) => (
        <styled.ShiftCardContainer
          ref={provided.innerRef as React.RefObject<HTMLDivElement>}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          isDragging={snapshot.isDragging as boolean}
          style={{
            ...provided.draggableProps.style as React.CSSProperties,
            backgroundColor: snapshot.isDragging ? '#a5d6a7' : (status === ShiftStatus.Late ? '#ffcdd2' : '#e8f5e9'),
            color: status === ShiftStatus.Late ? '#b71c1c' : '#1b5e20',
            border: `1px solid ${status === ShiftStatus.Late ? '#ef9a9a' : '#a5d6a7'}`,
          }}
        >
          <styled.Header>
            <styled.AvatarContainer>
              <Avatar
                alt='Picture'
                src={shift.employeePicture ?? undefined}
                sx={{
                  width: '3rem', height: '3rem', mr: '0.4rem', backgroundColor: status === ShiftStatus.Late ? '#f44336' : undefined,
                }}>
                {shift.employeePicture ? null : shift.employeeName.charAt(0).toUpperCase()}
              </Avatar>
            </styled.AvatarContainer>
            <styled.InfoContainer>

              <Typography variant='body2'>
                <styled.SmallLabel>Plan:</styled.SmallLabel><span style={{ fontWeight: 'bold' }}>{`${shift.startTime} - ${shift.endTime}`}</span><styled.SmallLabel>{' PST'}</styled.SmallLabel>
              </Typography>

              <Typography variant='body2' style={{ opacity: 0.7 }}>
                <styled.SmallLabel>Real:</styled.SmallLabel><span style={{ fontWeight: 'bold' }}>{clockIn ? (
                  <span style={{ color: getShiftBasicStatusColor('clockin', shift) }}>
                    {clockIn?.time ? `${clockIn.time}` : ''}
                  </span>) : ''}
                {' - '}
                {clockOut ? (
                  <span style={{ color: getShiftBasicStatusColor('clockout', shift) }}>
                    {clockOut?.time ? `${clockOut.time}` : ''}
                  </span>
                ) : ''}
                </span> <styled.SmallLabel>{' PST'}</styled.SmallLabel>
              </Typography>

            </styled.InfoContainer>
            <IconButton onClick={handleMenuClick} aria-label='chat with employee' size='small' disabled={!shift.phoneNumber}>
              <MoreHorizIcon />
            </IconButton>
            <Menu
              id={`shift-menu-${shift.assignmentId}`}
              anchorEl={anchorEl}
              open={openMenu}
              onClose={handleMenuClose}
              MenuListProps={{
                'aria-labelledby': 'basic-button',
              }}
            >
              {/* <MenuItem onClick={() => { handleMenuClose(); handleEdit(); }}>
                <EditOutlinedIcon sx={{ mr: '0.4rem' }} />
                Edit
              </MenuItem> */}
              <MenuItem onClick={() => {
                openWhatsApp(shift.phoneNumber);
              }} disabled={!shift.phoneNumber}>
                <ChatBubbleOutlineIcon sx={{ mr: '0.4rem' }} />
                Chat
              </MenuItem>
              {/* <MenuItem onClick={() => { handleMenuClose(); handleViewMore(); }}>
                <VisibilityIcon sx={{ mr: '0.4rem' }} />
                View more
              </MenuItem> */}
              <MenuItem onClick={() => {
                handleMenuClose(); handleEdit();
              }}>
                <AddIcon sx={{ mr: '0.4rem' }} />
                Add task - wip
              </MenuItem>
              <MenuItem onClick={() => {
                handleMenuClose(); handleEdit();
              }}>
                <QueueIcon sx={{ mr: '0.4rem' }} />
                Copy to tomorrow - wip
              </MenuItem>
              <MenuItem onClick={() => {
                handleMenuClose(); handleEdit();
              }}>
                <DashboardIcon sx={{ mr: '0.4rem' }} />
                Get Report - wip
              </MenuItem>
              <MenuItem onClick={handleInternalDelete}>
                <DeleteOutlineIcon sx={{ mr: '0.4rem' }} />
                Delete
              </MenuItem>
            </Menu>
          </styled.Header>
          <styled.Footer>
            <styled.TimeInfo>
              <Typography variant='caption'>
                {shift.employeeName || 'Shift'}
              </Typography>
            </styled.TimeInfo>
            <styled.OnTimeInfo>
              <Typography variant='caption' sx={{ color: getStatusColor(status, onTimeDifferenceText) }}>
                {statusText}
              </Typography>
            </styled.OnTimeInfo>
          </styled.Footer>
          <styled.Footer>
            <styled.TimeInfo>
              <Typography variant='caption' sx={{ mt: '0.4rem' }}>
                {'Total '}
                <span style={{ color: getShiftBasicStatusColor('total-day', shift) }}>
                Day:<b>{`${hours}h ${minutes}m`}</b>
                </span>
              </Typography>
            </styled.TimeInfo>
            <styled.OnTimeInfo>
              <styled.TimeInfo>
                <Typography variant='caption' sx={{ mt: '0.4rem' }}>
                  <span style={{ color: getShiftBasicStatusColor('total-week', shift) }}>
                  Week: <b>{`${Math.floor(employeeWeeklyTotalMinutes / 60)}h`}</b>
                  </span>
                </Typography>
              </styled.TimeInfo>
            </styled.OnTimeInfo>
          </styled.Footer>
        </styled.ShiftCardContainer>
      )}
    </Draggable>
  );
};

export default ShiftCard;

/* Add Real Day time here if needed, using clockIn and clockOut times */
/* Example (simplified): */
/* {clockIn && clockOut && (
  ` | Real Day: ${calculateRealDuration(clockIn.time, clockOut.time)}h ${calculateRealDuration(clockIn.time, clockOut.time)}m`
)} */

// Helper function (optional, you can add this or similar logic elsewhere)
// Example: Calculate real duration if clock-in/out times are available
// const calculateRealDuration = (clockInTime: string, clockOutTime: string) => {
//   try {
//     const start = timeStringToDate(clockInTime);
//     const end = timeStringToDate(clockOutTime);
//     return differenceInMinutes(end, start);
//   } catch (error) { return 0; }
// };
