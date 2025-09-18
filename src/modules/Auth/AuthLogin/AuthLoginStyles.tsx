import Button from "@mui/material/Button";
import styled from "styled-components";
import { themeSc } from "@/theme";

export const PrimaryButton = styled(Button)`
  background-color: ${themeSc.colors.main};
  color: white;
  padding: 0.8rem 1.6rem;
  border-radius: 0.4rem;
  font-size: 1.6rem;
  text-transform: none;
  font-weight: 500;

  &.Mui-disabled {
    background-color: #6689ba6d;
    color: rgba(255, 255, 255, 0.7);
    cursor: not-allowed;
  }

  &:hover {
    background-color: ${themeSc.colors.mainLight};
  }
`;
