// ShiftCard.tsx
import React from 'react';
import { Draggable } from 'react-beautiful-dnd';
import { AssignedShift } from './types';
import * as S from './ShiftCardStyles';
import { Avatar, Box, Typography, IconButton } from '@mui/material';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';

interface ShiftCardProps {
  shift: AssignedShift;
  index: number;
}

const ShiftCard: React.FC<ShiftCardProps> = ({ shift, index }) => {
  const handleEdit = () => {
    // TODO: Implement shift editing logic (e.g., open a modal)
    console.log('Editing shift:', shift);
    alert(`Edit shift: ${shift.employeeName || `${shift.startTime} - ${shift.endTime}`}`);
  };

  const handleChat = () => {
    // TODO: Implement chat functionality
    console.log('Chat with employee:', shift.employeeId);
    alert(`Chat with ${shift.employeeName || 'employee'}`);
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
          <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Avatar sx={{ width: 32, height: 32, mr: 0.5 }}>
                {shift.employeeName ? shift.employeeName.charAt(0).toUpperCase() : 'S'}
              </Avatar>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width:'-webkit-fill-available', textAlign:'center' }}>
                <Typography variant="body2" fontWeight="bold">
                  {`${shift.startTime} - ${shift.endTime}`}
                </Typography>
                <Typography variant="caption">
                  {shift.employeeName || 'Shift'}
                </Typography>
              </Box>
            <IconButton onClick={handleChat} aria-label="chat with employee" size="small">
              <ChatBubbleOutlineIcon />
            </IconButton>
          </Box>
        </S.ShiftCardContainer>
      )}
    </Draggable>
  );
};

export default ShiftCard;