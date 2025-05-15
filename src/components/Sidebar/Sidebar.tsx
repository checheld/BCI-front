import * as React from 'react';
import * as styled from './SidebarStyles';
import type { Route } from '@/config/constants';
import { QuickTipsModal } from '@/components/QuickTipsModal';
import { SettingsModal } from '@/components/SettingsModal';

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
  const [openModal, setOpenModal] = React.useState<string | undefined>(null);

  const handleCloseModal = () => {
    setOpenModal(null);
  };

  const handleClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: Route,
  ) => {
    onClose();

    if (route.isModal && route.componentName) {
      event.preventDefault();
      setOpenModal(route.componentName);
    }
  };

  return (
    <styled.SidebarContainer isOpen={isOpen}>
      <styled.CloseButton onClick={onClose}>✖</styled.CloseButton>
      <styled.Title>{title}</styled.Title>
      {children}
      <nav>
        <styled.NavList>
          {routes.map(route => {
            const isExternalLink = route.path?.startsWith('http') ?? false;

            return (
              <li key={route.label}>
                <styled.NavItem
                  href={route.isModal ? '' : route.path}
                  onClick={e => {
                    handleClick(e, route);
                  }}
                  target={!route.isModal && isExternalLink ? '_blank' : undefined}
                  rel={!route.isModal && isExternalLink ? 'noopener noreferrer' : undefined}
                  role={route.isModal ? 'button' : 'link'}
                  aria-haspopup={route.isModal ? 'dialog' : undefined}
                >
                  {route.icon && (
                    <styled.StyledListItemIcon>
                      <route.icon fontSize='small' />
                    </styled.StyledListItemIcon>
                  )}
                  {route.label}
                </styled.NavItem>
              </li>
            );
          })}
        </styled.NavList>
      </nav>

      {/* Render dinámico de modales */}
      {openModal === 'QuickTipsModal' && (
        <QuickTipsModal open={true} onClose={handleCloseModal} />
      )}
      {openModal === 'SettingsModal' && (
        <SettingsModal isOpen={true} onClose={handleCloseModal} />
      )}
    </styled.SidebarContainer>
  );
};

export default Sidebar;
