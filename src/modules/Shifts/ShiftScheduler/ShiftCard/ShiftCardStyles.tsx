// ShiftCardStyles.tsx
import styled from 'styled-components';
import { Box } from '@mui/material';

type CardProps = {
  isDragging: boolean;
};

export const ShiftCardContainer = styled.div<CardProps>`
  user-select: none;
  padding: 0.4rem 0.8rem;
  margin: 0 0 0.8rem 0;
  min-height: 3rem;
  background-color: ${props => (props.isDragging ? '#a5d6a7' : '#e8f5e9')};
  color: #1b5e20;
  border: 1px solid #a5d6a7;
  border-radius: 0.4rem;
  font-size: 1.6rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: grab;
  width: -webkit-fill-available;

`;

export const Header = styled(Box)`
  display: flex;
  align-items: center;
  width: 100%;
  justify-content: space-between;
  margin-bottom: 0.4rem;
`;

export const AvatarContainer = styled(Box)`
  width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
`;

export const InfoContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: -webkit-fill-available;
  text-align: center;
  margin-left: 0.4rem;
`;

export const Footer = styled(Box)`
  display: flex;
  align-items: center;
  width: 100%;
  justify-content: space-between;
  border-top: solid 1px #DDD;
  padding-top: 0.4rem;
`;

export const TimeInfo = styled(Box)`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  text-align: left;
  align-items: center;
`;

export const OnTimeInfo = styled(Box)`
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
`;
