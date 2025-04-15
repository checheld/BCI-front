import styled from 'styled-components';

export const LocationRowContainer = styled.div`
  display: flex;
  border-bottom: 1px solid #eee;
  min-height: 80px;
`;

export const LocationNameColumn = styled.div`
  width: 150px;
  padding: 10px;
  border-right: 1px solid #eee;
  background-color: #f9f9f9;
  font-weight: bold;
  display: flex;
  align-items: center;
`;

export const DayColumnContainer = styled.div<{ isDraggingOver: boolean; isEmpty?: boolean }>`
  flex: 1;
  padding: 10px;
  border-right: 1px solid #eee;
  min-width: 120px; /* Ensure minimum width for columns */
  background-color: ${(props) => (props.isDraggingOver ? '#e3f2fd' : '#fff')};
  transition: background-color 0.2s ease;
  min-height: 60px; /* Ensure droppable area has height even when empty */
  display: flex; /* Para centrar el contenido */
  justify-content: center; /* Centrar horizontalmente */
  align-items: center; /* Centrar verticalmente */
  ${(props) => props.isEmpty && `
    color: #aaa;
    font-size: 0.8em;
  `}
`;

export const EmptyDropMessage = styled.div`
  /* Ya no es necesario, la lógica de "celda vacía" está en DayColumnContainer */
  display: none;
`;