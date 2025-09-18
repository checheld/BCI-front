import { Button, Typography } from "@mui/material";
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

export const PhoneNumberInput = styled("input").withConfig({
  shouldForwardProp: (prop) => prop !== "error",
})<{ error?: boolean }>`
  font-size: 1.6rem;
  padding: 2rem;
  border-radius: 4px;
  border: 1px solid ${(props) => (props.error ? "red" : "#ccc")};
  width: 100%;
  box-sizing: border-box;
`;

export const PhoneNumberLabel = styled.label`
  margin-bottom: 2rem;
  font-size: 1.6rem;
`;

export const ErrorMessage = styled(Typography)`
  color: red;
  font-size: 1.2rem;
  margin-top: 4px;
`;
