// LocationRow.tsx
import React from 'react';
import { Droppable } from 'react-beautiful-dnd';
import ShiftCard from './ShiftCard';
import { Location, AssignedShift, DayInfo } from './types';
import * as styled from './LocationRowStyles';

interface LocationRowProps {
  staff: Location;
  days: DayInfo[];
  shifts: { [date: string]: AssignedShift[] }; // Shifts for this staff member, keyed by date YYYY-MM-DD
}

const LocationRow: React.FC<LocationRowProps> = ({ staff, days, shifts }) => {
  return (
    <styled.LocationRowContainer>
      {/* Location Name Column */}
      <styled.LocationNameColumn>
        {staff.name}
      </styled.LocationNameColumn>

      {/* Day Columns */}
      {days.map((day) => {
        const droppableId = `${staff.id}-${day.formattedDate}`; // Unique ID for the droppable cell
        const dayShifts = shifts[day.formattedDate] || []; // Get shifts for this staff on this day

        return (
          <Droppable key={day.formattedDate} droppableId={droppableId} >
            {(provided, snapshot) => (
              <styled.DayColumnContainer
                ref={provided.innerRef}
                {...provided.droppableProps}
                isDraggingOver={snapshot.isDraggingOver}
              >
                {dayShifts.map((shift, index) => (
                  <ShiftCard key={shift.assignmentId} shift={shift} index={index} />
                ))}
                {provided.placeholder}
                 {/* Optionally display message when empty */}
                 {dayShifts.length === 0 && !snapshot.isDraggingOver && (
                    <styled.EmptyDropMessage>
                        Drop shift here
                    </styled.EmptyDropMessage>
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