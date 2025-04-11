import { styled } from 'styled-components';
import Button from '@mui/material/Button';

export const StyledButton = styled(Button)<{ $isActive?: boolean }>`
  margin-right: 0.8rem;
  padding: 0.8rem 1.6rem;
  border-radius: 0.8rem;
  background-color: ${({ $isActive }) => ($isActive ? '#fdd835' : 'transparent')};
  color: ${({ $isActive }) => ($isActive ? '#000' : '#666')};
  transition: all 0.2s ease;

  &:hover {
    background-color: ${({ $isActive }) => ($isActive ? '#fdd835' : '#eee')};
  }
`;
