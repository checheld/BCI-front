// ShiftCard.tsx
import React from 'react';
import { Draggable } from 'react-beautiful-dnd';
import {
  Avatar, Box, Typography, IconButton,
} from '@mui/material';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import { format, differenceInMinutes } from 'date-fns';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import * as S from './ShiftCardStyles';
import { type AssignedShift } from './types';
import { timeStringToDate } from '@/utils/dateCalculates';

type ShiftCardProps = {
  shift: AssignedShift;
  index: number;
};

const ShiftCard: React.FC<ShiftCardProps> = ({ shift, index }) => {
  const handleEdit = () => {
    // TODO: Implement shift editing logic (e.g., open a modal)
    console.log('Editing shift:', shift);
  };

  const handleChat = () => {
    // TODO: Implement chat functionality
    console.log('Chat with employee:', shift.employeeId);
  };

  // Calculate the difference in hours and minutes
  const startTimeDate = timeStringToDate(shift.startTime);
  const endTimeDate = timeStringToDate(shift.endTime);
  const totalMinutes = differenceInMinutes(endTimeDate, startTimeDate);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return (
    <Draggable draggableId={shift.assignmentId} index={index}>
      {(provided, snapshot) => (
        <S.ShiftCardContainer
          ref={provided.innerRef as React.RefObject<HTMLDivElement>}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          isDragging={snapshot.isDragging as boolean}
          style={provided.draggableProps.style as React.CSSProperties}
          onClick={handleEdit}
        >
          <Box sx={{
            display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'space-between',
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Avatar sx={{ width: 32, height: 32, mr: 0.5 }}>
                {shift.employeeName ? shift.employeeName.charAt(0).toUpperCase() : 'S'}
              </Avatar>
            </Box>
            <Box sx={{
              display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '-webkit-fill-available', textAlign: 'center',
            }}>
              <Typography variant='body2' fontWeight='bold'>
                {`${shift.startTime} - ${shift.endTime}`}
              </Typography>
              <Typography variant='caption'>
                {shift.employeeName || 'Shift'}
              </Typography>
            </Box>
            <IconButton onClick={handleChat} aria-label='chat with employee' size='small'>
              <ChatBubbleOutlineIcon />
            </IconButton>
          </Box>
          <Box sx={{
            display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'space-between', borderTop: 'solid 1px #DDD',
          }}>
            <Box sx={{
              display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', textAlign: 'left',
            }}>
              <Box sx={{
                display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', mr: 1,
              }}>
                <AccessTimeIcon sx={{ mr: 0.5, fontSize: 'inherit' }} />
                <Typography variant='caption' sx={{ mt: 0.5 }}>
                  {`${hours}h ${minutes}m`}
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end' }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <Typography variant='caption'>
                  {'On-time: 25m'}
                </Typography>
              </Box>
            </Box>
          </Box>
        </S.ShiftCardContainer>
      )}
    </Draggable>
  );
};

export default ShiftCard;
