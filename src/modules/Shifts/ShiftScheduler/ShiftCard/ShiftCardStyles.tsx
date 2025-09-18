import styled from "styled-components";
import { Box } from "@mui/material";

export const ShiftCardContainer = styled.div<{ isDragging: boolean }>`
  user-select: none;
  padding: 0.5rem 0.5rem;
  margin-bottom: 0.8rem;
  // margin: 0 0 0.8rem;
  min-height: 3rem;
  background-color: ${(props) => (props.isDragging ? "#a5d6a7" : "#fff")};
  color: #1b5e20;
  //border: 5px solid #a5d6a7;
  border-radius: 2rem;
  font-size: 1.6rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: grab;
  width: 100%;
`;

export const Header = styled(Box)`
  display: flex;
  align-items: center;
  width: 100%;
  justify-content: space-between;
  margin-bottom: 0.4rem;
  padding-bottom: 0.4rem;
  border-bottom: solid 1px #32323282;
`;

export const AvatarContainer = styled(Box)`
  //width: 1rem;
  height: 2rem;
  display: flex;
  align-items: center;
`;

export const InfoContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  text-align: center;
  margin-left: 0.4rem;
  align-items: center;
`;

export const Footer = styled(Box)`
  display: flex;
  align-items: flex-start;
  width: 100%;
  justify-content: space-evenly;

  padding-top: 0.1rem;
`;

export const TimeInfo = styled(Box)`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  text-align: left;
  align-items: flex-end;
`;

export const OnTimeInfo = styled(Box)`
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
`;

export const SmallLabel = styled.span`
  font-size: 1.2rem;
`;
