import React from "react";
import { Droppable } from "react-beautiful-dnd";
import ShiftCard from "./ShiftCard";
import { Location, AssignedShift, DayInfo } from "./types";
import * as styled from "./LocationRowStyles";
import { IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/AddCircleOutlineOutlined";

interface LocationRowProps {
  location: Location;
  days: DayInfo[];
  shifts: { [date: string]: AssignedShift[] }; 
  onOpenShiftModal: (locationId: string, date: string) => void;
}

const LocationRow: React.FC<LocationRowProps> = ({ location, days, shifts, onOpenShiftModal }) => {
  const [isAddShiftModalOpen, setIsAddShiftModalOpen] = React.useState(false);
  const [selectedDateForModal, setSelectedDateForModal] = React.useState<string | null>(null);

  console.log({ location })

  const handleOpenAddShiftModal = (date: string) => {
    
    setSelectedDateForModal(date);
    setIsAddShiftModalOpen(true);
  };

  const handleCloseAddShiftModal = () => {
    setIsAddShiftModalOpen(false);
    setSelectedDateForModal(null);
  };
  console.log({ days })

  return (
    <styled.LocationRowContainer>
      {/* Location Name Column */}
      <styled.LocationNameColumn>{location.name}</styled.LocationNameColumn>

      {/* Day Columns */}
      {days.map((day) => {
        const droppableId = `${location.id}-${day.formattedDate}`; 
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
                  onClick={() => onOpenShiftModal(location.id,day.formattedDate)}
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