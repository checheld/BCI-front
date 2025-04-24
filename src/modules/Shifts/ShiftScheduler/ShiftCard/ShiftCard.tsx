import * as React from 'react';
import { Draggable } from 'react-beautiful-dnd';
import {
  Avatar, Typography, IconButton,
} from '@mui/material';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { differenceInMinutes } from 'date-fns';
import * as styled from './ShiftCardStyles';
import { type AssignedShift } from '@/types/shift';
import { timeStringToDate } from '@/utils/timeStringToDate';

type ShiftCardProps = {
  shift: AssignedShift;
  index: number;
  onDelete: (assignmentId: string) => void;
};

const ShiftCard = ({ shift, index, onDelete }: ShiftCardProps) => {
  const handleEdit = () => {
    // TODO: Implement shift editing logic (e.g., open a modal)
    console.log('Editing shift:', shift);
  };

  const handleInternalDelete = (event: React.MouseEvent) => {
    event.stopPropagation();
    onDelete(shift.assignmentId);
  };

  const openWhatsApp = (phoneNumber: string | undefined) => {
    if (phoneNumber) {
      const whatsappUrl = `https://wa.me/${phoneNumber}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }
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
        <styled.ShiftCardContainer
          ref={provided.innerRef as React.RefObject<HTMLDivElement>}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          isDragging={snapshot.isDragging as boolean}
          style={provided.draggableProps.style as React.CSSProperties}
          onClick={handleEdit}
        >
          <styled.Header>
            <styled.AvatarContainer>
              <Avatar sx={{ width: '3rem', height: '3rem', mr: '0.4rem' }}>
                {shift.employeeName ? shift.employeeName.charAt(0).toUpperCase() : 'S'}
              </Avatar>
            </styled.AvatarContainer>
            <styled.InfoContainer>
              <Typography variant='body2' fontWeight='bold'>
                {`${shift.startTime} - ${shift.endTime}`}
              </Typography>
              <Typography variant='caption'>
                {shift.employeeName || 'Shift'}
              </Typography>
            </styled.InfoContainer>
            <IconButton onClick={() => {
              openWhatsApp(shift.phoneNumber);
            }} aria-label='chat with employee' size='small'>
              <ChatBubbleOutlineIcon />
            </IconButton>
          </styled.Header>
          <styled.Footer>
            <styled.TimeInfo>
              <AccessTimeIcon sx={{ mr: '0.4rem', fontSize: 'inherit' }} />
              <Typography variant='caption' sx={{ mt: '0.4rem' }}>
                {`${hours}h ${minutes}m`}
              </Typography>
            </styled.TimeInfo>
            <IconButton onClick={handleInternalDelete} aria-label='delete shift' size='small'>
              <DeleteOutlineIcon />
            </IconButton>
            <styled.OnTimeInfo>
              <Typography variant='caption'>
                {'On-time: 25m'}
              </Typography>
            </styled.OnTimeInfo>
          </styled.Footer>
        </styled.ShiftCardContainer>
      )}
    </Draggable>
  );
};

export default ShiftCard;
