import Link from "next/link";
import Button from "@mui/material/Button";
import { ListItemIcon as MuiListItemIcon } from "@mui/material";
import styled from "styled-components";
import { themeSc } from "@/theme";

export const SidebarContainer = styled.div<{ isOpen: boolean }>`
  position: fixed;
  top: 1rem;
  left: 0;
  width: ${(props) =>
    props.isOpen ? "20rem" : "5.6rem"}; /* Cambia el ancho */
  height: 100vh;
  border-right: 2px solid rgba(0, 0, 0, 0.1);
  background-color: ${themeSc.colors.background};
  color: ${themeSc.colors.main};
  padding: 6.4rem 0.8rem;
  transition: width 0.3s ease-in-out;
  display: flex;
  flex-direction: column;
  box-shadow: 0.4rem 0 0.8rem rgba(0, 0, 0, 0.1);
  z-index: 100;
  overflow: hidden;
`;

export const CloseButton = styled(Button)`
  background: none;
  border: none;
  color: ${themeSc.colors.main};
  font-size: 2rem;
  cursor: pointer;
  align-self: flex-end;
`;

export const Title = styled.h2<{ isOpen: boolean }>`
  font-size: ${(props) => (props.isOpen ? "2rem" : "0")};
  font-weight: bold;
  transition: font-size 0.3s;
  overflow: hidden;
`;

export const NavList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const NavItem = styled(Link)<{ isOpen: boolean }>`
  display: flex;
  align-items: center;
  font-size: 1.6rem;
  padding: 0.8rem;
  color: ${themeSc.colors.main};
  text-decoration: none;
  border-radius: 0.4rem;
  transition: background 0.2s ease-in-out;
  white-space: nowrap;

  &:hover {
    background-color: rgba(255, 255, 255, 0.2);
  }

  span {
    opacity: ${(props) => (props.isOpen ? 1 : 0)};
    transition: opacity 0.3s ease-in-out;
  }
`;

export const StyledListItemIcon = styled(MuiListItemIcon)`
  min-width: auto;
  margin-right: 0.8rem;
  color: ${themeSc.colors.secondary};
`;
