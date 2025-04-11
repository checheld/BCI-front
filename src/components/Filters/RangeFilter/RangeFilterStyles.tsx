import styled from 'styled-components';

export const FilterContainer = styled.div`
  padding: 1.2rem;
//   background-color: #2d3748;
  border-radius: 0.8rem;
`;

export const DatePickerContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.2rem;
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;
