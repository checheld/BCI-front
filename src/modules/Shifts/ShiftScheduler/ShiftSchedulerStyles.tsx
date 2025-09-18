import styled from "styled-components";

export const SchedulerContainer = styled.div`
  font-size: 2rem;
  padding: 0rem;
`;

export const ScheduleWrapper = styled.div`
  border: 1px solid #ccc;
  border-radius: 0.4rem;
  overflow: hidden;
`;

export const HeaderRow = styled.div`
  display: flex;
  position: sticky;
  border-bottom: 1px solid #ccc;
  background-color: #ebf6fd;
  font-weight: bold;
  box-shadow: rgba(0, 0, 0, 0.15) 0px 3px 3px 0px;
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
