import Button from "@mui/material/Button";
import styled from "styled-components";
import { themeSc } from "@/theme";

export const TopbarContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background-color: ${themeSc.colors.background};
  color: ${themeSc.colors.main};
  padding: 0.4rem 0.8rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 100;
  box-shadow: 0px 0.4rem 0.8rem rgba(0, 0, 0, 0.1);
  border-bottom: 2px solid rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    padding: 0.8rem;
  }
`;

export const MenuButton = styled(Button)`
  background: none;
  border: none;
  cursor: pointer;
  color: ${themeSc.colors.main};
  font-size: 1.2rem;
  display: flex;
  align-items: center;

  svg {
    width: 2rem;
    height: 2rem;
  }

  &:hover {
    color: ${themeSc.colors.mainLight};
  }

  @media (max-width: 768px) {
    svg {
      width: 1.6rem;
      height: 1.6rem;
    }
  }
`;

export const Title = styled.h2`
  text-align: center;
  font-size: 1.6rem;
  font-weight: bold;

  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

export const LogoWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  flex-grow: 0.01;
`;

export const LogoutButton = styled(Button)`
  border-color: ${themeSc.colors.main};
  color: ${themeSc.colors.main};

  &:hover {
    border-color: ${themeSc.colors.mainLight};
    color: ${themeSc.colors.mainLight};
  }

  @media (max-width: 768px) {
    padding: 0.4rem 0.8rem;
    font-size: 0.8rem;
  }
`;
