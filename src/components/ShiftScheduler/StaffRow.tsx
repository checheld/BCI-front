// StaffRow.tsx
import React from 'react';
import { Droppable } from 'react-beautiful-dnd';
import ShiftCard from './ShiftCard';
import { Staff, AssignedShift, DayInfo } from './types';
import * as styled from './StaffRowStyles';

interface StaffRowProps {
  staff: Staff;
  days: DayInfo[];
  shifts: { [date: string]: AssignedShift[] }; // Shifts for this staff member, keyed by date YYYY-MM-DD
}

const StaffRow: React.FC<StaffRowProps> = ({ staff, days, shifts }) => {
  return (
    <styled.StaffRowContainer>
      {/* Staff Name Column */}
      <styled.StaffNameColumn>
        {staff.name}
      </styled.StaffNameColumn>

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
    </styled.StaffRowContainer>
  );
};

export default StaffRow;