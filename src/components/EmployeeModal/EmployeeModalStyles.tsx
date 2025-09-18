import { themeSc } from "@/theme";
import { Button } from "@mui/material";
import { styled } from "styled-components";

export const ModalContent = styled.div`
  padding: 1rem;
  font-size: 1.4rem;
  color: #1f2937;
  display: flex;
  flex-direction: column;
  min-width: 47rem;
`;

export const ModalForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  min-height: 25rem;
`;

export const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 0.8rem;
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
