import styled from 'styled-components';

export const SchedulerContainer = styled.div`
  font-size: 2rem;
  padding: 20px;
  font-family: Arial, sans-serif;
`;

export const ScheduleWrapper = styled.div`
  border: 1px solid #ccc;
  border-radius: 0.4rem;
  overflow: hidden;
`;

export const HeaderRow = styled.div`
  display: flex;
  border-bottom: 1px solid #ccc;
  background-color: #f0f0f0;
  font-weight: bold;
`;

export const HeaderCell = styled.div`
  width: 150px;
  padding: 10px;
  border-right: 1px solid #ccc;

  &:last-child {
    border-right: none;
  }
`;

export const DayHeaderCell = styled.div`
  flex: 1;
  padding: 10px;
  border-right: 1px solid #ccc;
  min-width: 120px;
  text-align: center;

  div:first-child {
    color: #666;
  }

  div:last-child {
    color: #888;
    font-size: 0.9em;
  }

  &:last-child {
    border-right: none;
  }
`;

export const AvailableShiftsContainer = styled.div`
  margin-top: 20px;
  padding: 10px;
  border: 1px dashed #ccc;

  h3 {
    margin-top: 0;
  }
`;
