import Button from "@mui/material/Button";
import styled from "styled-components";
import { themeSc } from "@/theme";

export const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 0.8rem;
  padding-top: 1rem;
`;

export const SecondaryButton = styled(Button)`
  background-color: white;
  color: #4b5563;
  padding: 0.8rem 1.6rem;
  border-radius: 0.4rem;
  font-size: 1.6rem;
  text-transform: none;
  font-weight: 500;
  border: 0.1rem solid #d1d5db;

  &:hover {
    background-color: #f3f4f6;
  }
`;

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
    background-color: #2563eb;
  }
`;
