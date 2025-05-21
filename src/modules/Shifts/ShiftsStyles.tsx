import Button from '@mui/material/Button';
import styled from 'styled-components';
import { themeSc } from '@/theme';

export const WeekNavigation = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 1rem auto;
  width: 50%;

`;

export const WeekLabel = styled.div`
  font-size: 1.2rem;
  font-weight: 500;
`;

export const WeekButton = styled(Button)`
  border-color: ${themeSc.colors.main};
  color: ${themeSc.colors.main};

  &:hover {
    border-color:  ${themeSc.colors.mainLight};
    color: ${themeSc.colors.mainLight};
  }

  @media (max-width: 768px) {
    padding: 0.4rem 0.8rem;
    font-size: 0.8rem;
  }
`;
