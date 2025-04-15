import React from "react";
import { Droppable } from "react-beautiful-dnd";
import ShiftCard from "./ShiftCard";
import { Location, AssignedShift, DayInfo } from "./types";
import * as styled from "./LocationRowStyles";
import { IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/AddCircleOutlineOutlined";

interface LocationRowProps {
  staff: Location;
  days: DayInfo[];
  shifts: { [date: string]: AssignedShift[] }; // Shifts for this staff member, keyed by date
}

const LocationRow: React.FC<LocationRowProps> = ({ staff, days, shifts }) => {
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

  return (
    <styled.LocationRowContainer>
      {/* Location Name Column */}
      <styled.LocationNameColumn>{staff.name}</styled.LocationNameColumn>

      {/* Day Columns */}
      {days.map((day) => {
        const droppableId = `${staff.id}-${day.formattedDate}`; // Unique ID for the droppable cell
        const dayShifts = shifts[day.formattedDate] || []; // Get shifts for this staff on this day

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
                {/* Botón de suma cuando la celda está vacía */}
                {dayShifts.length === 0 && !snapshot.isDraggingOver && (
                  <IconButton
                    onClick={() => handleOpenAddShiftModal(day.formattedDate)}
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