import React from 'react';
import { Draggable } from 'react-beautiful-dnd';
import { AssignedShift } from './types';

interface ShiftCardProps {
  shift: AssignedShift;
  index: number;
}

const ShiftCard: React.FC<ShiftCardProps> = ({ shift, index }) => {
  const handleEdit = () => {
    // TODO: Implement shift editing logic (e.g., open a modal)
    console.log('Editing shift:', shift);
    alert(`Edit shift: ${shift.label || `${shift.startTime} - ${shift.endTime}`}`);
  };

  return (
    <Draggable draggableId={shift.assignmentId} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          style={{
            userSelect: 'none',
            padding: '0.8rem',
            margin: '0 0 0.8rem 0',
            minHeight: '50px',
            backgroundColor: snapshot.isDragging ? '#a5d6a7' : '#e8f5e9', // Light green
            color: '#1b5e20', // Dark green text
            border: '1px solid #a5d6a7',
            borderRadius: '4px',
            fontSize: '1.6rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            cursor: 'grab',
            ...provided.draggableProps.style,
          }}
          onClick={handleEdit} // Add onClick for editing
        >
          <div>{shift.label || 'Shift'}</div>
          <div>{`${shift.startTime} - ${shift.endTime}`}</div>
        </div>
      )}
    </Draggable>
  );
};

export default ShiftCard;