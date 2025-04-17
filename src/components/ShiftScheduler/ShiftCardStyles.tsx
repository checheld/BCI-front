// ShiftCardStyles.tsx
import styled from 'styled-components';

interface CardProps {
  isDragging: boolean;
}

export const ShiftCardContainer = styled.div<CardProps>`
  user-select: none;
  padding: 0.4rem 0.8rem;
  margin: 0 0 0.8rem 0;
  min-height: 50px;
  background-color: ${(props) => (props.isDragging ? '#a5d6a7' : '#e8f5e9')}; /* Light green */
  color: #1b5e20; /* Dark green text */
  border: 1px solid #a5d6a7;
  border-radius: 4px;
  font-size: 1.6rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  cursor: grab;
  width:-webkit-fill-available;
  /* The style prop from react-beautiful-dnd will be applied at runtime */
`;