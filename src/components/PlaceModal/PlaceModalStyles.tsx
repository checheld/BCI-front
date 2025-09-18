import Button from "@mui/material/Button";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import LocationOffOutlinedIcon from "@mui/icons-material/LocationOffOutlined";
import LocationOn from "@mui/icons-material/LocationOn";
import Delete from "@mui/icons-material/DeleteOutlineOutlined";
import styled from "styled-components";
import { themeSc } from "@/theme";

export const ModalOverlay = styled.div<{ isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: ${(props) => (props.isOpen ? "flex" : "none")};
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

export const ModalContainer = styled.div`
  background-color: white;
  width: 50rem;
  max-width: 90vw;
  border-radius: 0.8rem;
  box-shadow: 0 0.4rem 0.8rem rgba(0, 0, 0, 0.2);
  padding: 2.4rem;
`;

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2.4rem;
`;

export const ModalTitle = styled.h2`
  font-size: 2.4rem;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;

export const ModalBody = styled.div`
  margin-bottom: 2.4rem;
`;

export const FormRow = styled.div`
  margin-bottom: 1.6rem;

  label {
    display: block;
    font-size: 1.6rem;
    margin-bottom: 0.8rem;
    color: #1f2937;
    font-weight: 500;
  }
`;

export const ItemsContainer = styled.div`
  border: 0.1rem solid #e5e7eb;
  border-radius: 0.4rem;
  padding: 1.6rem;
  margin-top: 1.6rem;
`;

export const ItemRow = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 0.8rem;
  gap: 0.8rem;
`;

export const TextField = styled.input`
  width: 100%;
  padding: 0.8rem;
  border: 0.4rem solid #d1d5db;
  border-radius: 0.4rem;
  font-size: 1.6rem;
`;

export const AddItemButton = styled(Button)`
  font-size: 1.6rem;
  padding: 0.8rem 1.2rem;
  margin-top: 0.8rem;
  text-transform: none;
  color: ${themeSc.colors.main};
  border: 0.1rem solid #d1d5db;
  border-radius: 0.4rem;

  &:hover {
    background-color: #f3f4f6;
    border-color: ${themeSc.colors.main};
  }

  .MuiButton-startIcon {
    margin-right: 0.4rem;
  }
`;

export const Select = styled.select`
  width: 100%;
  padding: 0.8rem;
  border: 0.4rem solid #d1d5db;
  border-radius: 0.4rem;
  font-size: 1.6rem;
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

  &:hover {
    background-color: ${themeSc.colors.mainLight};
  }
  &.Mui-disabled {
    background-color: #6689ba6d;
    color: rgba(255, 255, 255, 0.7);
    cursor: not-allowed;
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
  //border: 0.4rem solid #d1d5db;

  &:hover {
    background-color: #f3f4f6;
  }
`;

export const ItemLabel = styled.span`
  font-size: 1.6rem;
  margin-left: 0.8rem;
`;

export const CheckCircleIcon = styled(CheckCircleOutlineIcon)`
  margin-left: 0.8rem;
  vertical-align: middle;
  color: ${themeSc.colors.main};
`;

export const DeleteIcon = styled(Delete)`
  margin-left: 0.8rem;
  vertical-align: middle;
  color: ${themeSc.colors.main};
  cursor: pointer;
  &:hover {
    color: ${themeSc.colors.mainLight};
  }
`;

export const LocationOffIcon = styled(LocationOffOutlinedIcon)`
  margin-left: 0.8rem;
  vertical-align: middle;
  color: ${themeSc.colors.main};
`;

export const LocationOnIcon = styled(LocationOn)`
  margin-left: 0.8rem;
  vertical-align: middle;
  color: ${themeSc.colors.secondary};
  cursor: pointer;
`;

export const StyledLocationOffIcon = styled(LocationOffIcon)`
  margin-left: 0.8rem;
  vertical-align: middle;
  color: ${themeSc.colors.main};
`;
