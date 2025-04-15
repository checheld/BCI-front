// ShiftCard.tsx
import React from 'react';
import { Draggable } from 'react-beautiful-dnd';
import { AssignedShift } from './types';
import * as S from './ShiftCardStyles';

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
        <S.ShiftCardContainer
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          isDragging={snapshot.isDragging}
          style={provided.draggableProps.style} // Apply the style prop from react-beautiful-dnd
          onClick={handleEdit} // Add onClick for editing
        >
          <div>{shift.label || 'Shift'}</div>
          <div>{`${shift.startTime} - ${shift.endTime}`}</div>
        </S.ShiftCardContainer>
      )}
    </Draggable>
  );
};

export default ShiftCard;