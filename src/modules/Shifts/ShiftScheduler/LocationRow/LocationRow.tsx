import React from 'react';
import { Droppable, type DroppableProvided, type DroppableState } from 'react-beautiful-dnd';
import { IconButton, Typography, Box } from '@mui/material';
import AddIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { differenceInMinutes, isToday, parseISO } from 'date-fns';
import ShiftCard from '../ShiftCard/ShiftCard';
import * as styled from './LocationRowStyles';
import { type Location, type AssignedShift, type DayInfo } from '@/types/shift';
import { timeStringToDate } from '@/utils/timeStringToDate';

type LocationRowProps = {
  location: Location;
  days: DayInfo[];
  shifts: Record<string, AssignedShift[]>;
  weeklyHoursAccumulated?: Record<string, number>;
  onOpenShiftModal: (locationId: string, date: string, day: string) => void;
  onDelete: (assignmentId: string) => void;
  onEdit: (shift: AssignedShift) => void;
};

const LocationRow: React.FC<LocationRowProps> = React.memo(({ location, days, shifts, onOpenShiftModal, onDelete, onEdit, weeklyHoursAccumulated }) => {
  const totalMinutes = days.reduce((sum, day) => {
    const dayShifts = shifts[day.formattedDate] || [];
    const dayTotalMinutes = dayShifts.reduce((shiftSum, shift) => {
      try {
        const startTime = timeStringToDate(shift.startTime);
        const endTime = timeStringToDate(shift.endTime);
        return shiftSum + differenceInMinutes(endTime, startTime);
      } catch (error) {
        console.error('Error calculating time difference:', error, shift);
        return shiftSum;
      }
    }, 0);
    return sum + dayTotalMinutes;
  }, 0);

  const totalHours = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;

  return (
    <styled.LocationRowContainer>
      {/* Location Name Column */}
      <styled.LocationNameColumn>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <Typography variant='subtitle1' fontWeight='bold'>{location.name}</Typography>
          <styled.TimeInfo>
            <AccessTimeIcon sx={{ mr: '0.4rem', fontSize: 'inherit' }} />
            <Typography variant='caption' sx={{ mt: '0.4rem' }}>
              {`${totalHours}h ${remainingMinutes}m`}
            </Typography>
          </styled.TimeInfo>
        </Box>
      </styled.LocationNameColumn>

      {/* Day Columns */}
      {days.map(day => {
        const droppableId = `${location.id}@${day.formattedDate}`;
        const dayShifts = shifts[day.formattedDate] || [];
        const isTodayColumn = isToday(parseISO(day.formattedDate));

        return (
          <Droppable key={day.formattedDate} droppableId={droppableId}>
            {(provided: DroppableProvided, snapshot: DroppableState) => (
              <styled.DayColumnContainer
                ref={provided.innerRef as React.RefObject<HTMLDivElement>}
                {...provided.droppableProps}
                isDraggingOver={snapshot.isDraggingOver as boolean}
                isEmpty={dayShifts.length === 0 && !snapshot.isDraggingOver}
                isToday={isTodayColumn}
              >
                {dayShifts.map((shift, index) => (
                  <ShiftCard
                    key={shift.assignmentId}
                    shift={shift}
                    index={index}
                    weeklyHoursAccumulated={weeklyHoursAccumulated}
                    onDelete={onDelete}
                    onEdit={onEdit}
                  />
                ))}
                {provided.placeholder}
                {!snapshot.isDraggingOver && (
                  <IconButton
                    onClick={() => {
                      onOpenShiftModal(location.id, day.formattedDate, day.day);
                    }}
                    aria-label='add new shift'
                    sx={{ mt: dayShifts.length > 0 ? 1 : 0 }} // Add margin top if shifts exist
                  >
                    <AddIcon fontSize='large' />
                  </IconButton>
                )}
              </styled.DayColumnContainer>
            )}
          </Droppable>
        );
      })}
    </styled.LocationRowContainer>
  );
});

export default LocationRow;
