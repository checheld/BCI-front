import React from "react";
import { Droppable } from "react-beautiful-dnd";
import ShiftCard from "./ShiftCard";
import { Location, AssignedShift, DayInfo } from "./types";
import * as styled from "./LocationRowStyles";
import { IconButton, Typography, Box } from "@mui/material";
import AddIcon from "@mui/icons-material/AddCircleOutlineOutlined";
import { differenceInMinutes } from "date-fns";
import { timeStringToDate } from '@/utils/dateCalculates'; 

interface LocationRowProps {
  location: Location;
  days: DayInfo[];
  shifts: { [date: string]: AssignedShift[] };
  onOpenShiftModal: (locationId: string, date: string) => void;
}

const LocationRow: React.FC<LocationRowProps> = ({ location, days, shifts, onOpenShiftModal }) => {
  const [isAddShiftModalOpen, setIsAddShiftModalOpen] = React.useState(false);
  const [selectedDateForModal, setSelectedDateForModal] = React.useState<string | null>(null);

  const handleOpenAddShiftModal = (date: string) => {
    setSelectedDateForModal(date);
    setIsAddShiftModalOpen(true);
  };

  const handleCloseAddShiftModal = () => {
    setIsAddShiftModalOpen(false);
    setSelectedDateForModal(null);
  };

  // Calculate total hours for the location across all displayed days
  const totalMinutes = days.reduce((sum, day) => {
    const dayShifts = shifts[day.formattedDate] || [];

    console.log({ dayShifts})
    const dayTotalMinutes = dayShifts.reduce((shiftSum, shift) => {
      try {
        const startTime = timeStringToDate(shift.startTime);
        const endTime = timeStringToDate(shift.endTime);
        return shiftSum + differenceInMinutes(endTime, startTime);
      } catch (error) {
        console.error("Error calculating time difference:", error, shift);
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
          <Typography variant="subtitle1" fontWeight="bold">{location.name}</Typography>
          <Typography variant="caption" color="text.secondary">
            {`Total: ${totalHours}h ${remainingMinutes}m`}
          </Typography>
        </Box>
      </styled.LocationNameColumn>

      {/* Day Columns */}
      {days.map((day) => {
        const droppableId = `${location.id}@${day.formattedDate}`;
        const dayShifts = shifts[day.formattedDate] || [];

        return (
          <Droppable key={day.formattedDate} droppableId={droppableId}>
            {(provided, snapshot) => (
              <styled.DayColumnContainer
                ref={provided.innerRef}
                {...provided.droppableProps}
                isDraggingOver={snapshot.isDraggingOver}
                isEmpty={dayShifts.length === 0 && !snapshot.isDraggingOver}
              >
                {dayShifts.map((shift, index) => (
                  <ShiftCard
                    key={shift.assignmentId}
                    shift={shift}
                    index={index}
                  />
                ))}
                {provided.placeholder}
                {dayShifts.length === 0 && !snapshot.isDraggingOver && (
                  <IconButton
                    onClick={() => onOpenShiftModal(location.id, day.formattedDate)}
                    aria-label="add new shift"
                  >
                    <AddIcon fontSize="large" />
                  </IconButton>
                )}
              </styled.DayColumnContainer>
            )}
          </Droppable>
        );
      })}
    </styled.LocationRowContainer>
  );
};

export default LocationRow;