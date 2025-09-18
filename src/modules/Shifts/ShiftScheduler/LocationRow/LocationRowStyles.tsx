import styled from "styled-components";
import { Box } from "@mui/material";

export const LocationRowContainer = styled.div`
  display: flex;
  border-bottom: 1px solid #eee;
  min-height: 6rem;
`;

export const LocationNameColumn = styled.div`
  width: 15rem;
  padding: 1.6rem 0.6rem;
  color: #555;
  border-right: 1px solid #eee;
  background-color: #f9f9f9;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const DayColumnContainer = styled.div<{
  isDraggingOver: boolean;
  isEmpty?: boolean;
  isToday?: boolean;
}>`
  flex: 1;
  padding: 0.8rem;
  border-right: 1px solid #eee;
  min-width: 12rem;
  background-color: ${(props) =>
    props.isToday ? "#ebf6fd" : props.isDraggingOver ? "#e3f2fd98" : "#fff"};
  transition: background-color 0.2s ease;
  min-height: 6rem;
  display: flex;
  justify-content: ${(props) => (props.isEmpty ? "center" : "space-between")};
  align-items: center;
  flex-direction: column;
  ${(props) =>
    props.isEmpty &&
    `
    color: #aaa;
    font-size: 0.8rem;
  `}
`;

export const EmptyDropMessage = styled.div`
  display: none;
`;

export const TimeInfo = styled(Box)`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  text-align: left;
  align-items: center;
`;
