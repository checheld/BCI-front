import Button from "@mui/material/Button";
import styled from "styled-components";
import { themeSc } from "@/theme";

export const WeekNavigation = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 0 auto;
  padding-bottom: 1rem;
  width: 50%;
`;

export const TodayButton = styled(Button)`
  border-color: ${themeSc.colors.main};
  color: ${themeSc.colors.main};
  font-size: 1.6rem;

  &:hover {
    border-color: ${themeSc.colors.mainLight};
    color: ${themeSc.colors.mainLight};
  }

  @media (max-width: 768px) {
    padding: 0.4rem 0.8rem;
    font-size: 1.2rem;
  }
`;
