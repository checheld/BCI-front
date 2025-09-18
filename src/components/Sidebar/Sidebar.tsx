import * as React from "react";
import Tooltip from "@mui/material/Tooltip";
import * as styled from "./SidebarStyles";
import type { Route } from "@/config/constants";
import { QuickTipsModal } from "@/components/QuickTipsModal";
import { SettingsModal } from "@/components/SettingsModal";
import { Box, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

type SidebarProps = {
  children?: React.ReactNode;
  title: string;
  routes: Route[];
  isOpen: boolean;
  onClose: () => void;
};

const Sidebar = ({
  children,
  title,
  routes,
  isOpen,
  onClose,
}: SidebarProps) => {
  const [openModal, setOpenModal] = React.useState<string | undefined>("");

  const handleCloseModal = () => {
    setOpenModal("");
  };

  const handleClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: Route
  ) => {
    onClose();

    if (route.isModal && route.componentName) {
      event.preventDefault();
      setOpenModal(route.componentName);
    }
  };

  return (
    <styled.SidebarContainer isOpen={isOpen}>
      <Box
        component='div'
        display={"flex"}
        justifyContent={"space-between"}
        padding={"0.8rem"}
        alignItems={"center"}
      >
        {/* <styled.Title isOpen={isOpen}>{title}</styled.Title>
        {isOpen && (
          // <styled.CloseButton onClick={onClose}>✖</styled.CloseButton>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        )} */}
        {children}
      </Box>
      <nav>
        <styled.NavList>
          {routes.map((route) => {
            const isExternalLink = route.path?.startsWith("http") ?? false;

            return (
              <li key={route.label}>
                <styled.NavItem
                  isOpen={isOpen}
                  href={route.isModal ? "" : route.path}
                  onClick={(e) => {
                    handleClick(e, route);
                  }}
                  target={
                    !route.isModal && isExternalLink ? "_blank" : undefined
                  }
                  rel={
                    !route.isModal && isExternalLink
                      ? "noopener noreferrer"
                      : undefined
                  }
                  role={route.isModal ? "button" : "link"}
                  aria-haspopup={route.isModal ? "dialog" : undefined}
                >
                  {route.icon && (
                    <Tooltip
                      disableHoverListener={isOpen}
                      title={route.label}
                      placement='right-start'
                      arrow
                    >
                      <styled.StyledListItemIcon>
                        <route.icon fontSize='small' />
                      </styled.StyledListItemIcon>
                    </Tooltip>
                  )}
                  <span>{route.label}</span>
                </styled.NavItem>
              </li>
            );
          })}
        </styled.NavList>
      </nav>

      {/* Render dinámico de modales */}
      {openModal === "QuickTipsModal" && (
        <QuickTipsModal open={true} onClose={handleCloseModal} />
      )}
      {openModal === "SettingsModal" && (
        <SettingsModal isOpen={true} onClose={handleCloseModal} />
      )}
    </styled.SidebarContainer>
  );
};

export default Sidebar;
