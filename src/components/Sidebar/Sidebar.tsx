import * as React from 'react';
import { ListItemIcon } from '@mui/material';
import * as styled from './SidebarStyles';
import type { Route } from '@/config/constants';

type SidebarProps = {
  children?: React.ReactNode;
  title?: string;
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
  return (
    <styled.SidebarContainer isOpen={isOpen}>
      <styled.CloseButton onClick={onClose}>✖</styled.CloseButton>
      <styled.Title>{title}</styled.Title>
      {children}
      <nav>
        <styled.NavList>
          {routes.map(route => (
            <li key={route.label}>
              <styled.NavItem
                href={route.path}
                onClick={onClose}
                target={route.path.startsWith('http') ? '_blank' : undefined}
                rel={
                  route.path.startsWith('http')
                    ? 'noopener noreferrer'
                    : undefined
                }
              >
                {route.icon && (
                  <styled.StyledListItemIcon>
                    <route.icon fontSize='small' />
                  </styled.StyledListItemIcon>
                )}
                {route.label}
              </styled.NavItem>
            </li>
          ))}
        </styled.NavList>
      </nav>
    </styled.SidebarContainer>
  );
};

export default Sidebar;
