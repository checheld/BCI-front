import styled from 'styled-components';

export const SchedulerContainer = styled.div`
  font-size: 2rem;
  padding: 1.6rem;
`;

export const ScheduleWrapper = styled.div`
  border: 1px solid #ccc;
  border-radius: 0.4rem;
  overflow: hidden;
`;

export const WeekNavigation = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
  margin: auto;
  width: 50%;

`;

export const WeekLabel = styled.div`
  font-size: 1.2rem;
  font-weight: 500;
`;

export const HeaderRow = styled.div`
  display: flex;
  border-bottom: 1px solid #ccc;
  background-color: #f0f0f0;
  font-weight: bold;
`;

export const HeaderCell = styled.div`
  width: 15rem;
  padding: 0.8rem;
  border-right: 1px solid #ccc;

  &:last-child {
    border-right: none;
  }
`;

export const DayHeaderCell = styled.div`
  flex: 1;
  padding: 0.8rem;
  border-right: 1px solid #ccc;
  min-width: 7.2rem;
  text-align: center;

  div:first-child {
    color: #666;
  }

  div:last-child {
    color: #888;
    font-size: 1.6rem;
  }

  &:last-child {
    border-right: none;
  }
`;

export const AvailableShiftsContainer = styled.div`
  margin-top: 1.6rem;
  padding: 0.8rem;
  border: 1px dashed #ccc;

  h3 {
    margin-top: 0;
  }
`;
