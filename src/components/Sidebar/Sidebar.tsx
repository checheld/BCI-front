import * as React from 'react';
import * as styled from './SidebarStyles';
import type { Route } from '@/config/constants';
import { QuickTipsModal } from '@/components/QuickTipsModal';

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
  const [isQuickTipsModalOpen, setIsQuickTipsModalOpen] = React.useState(false);

  const handleCloseQuickTipsModal = () => {
    setIsQuickTipsModalOpen(false);
  };

  return (
    <styled.SidebarContainer isOpen={isOpen}>
      <styled.CloseButton onClick={onClose}>✖</styled.CloseButton>
      <styled.Title>{title}</styled.Title>
      {children}
      <nav>
        <styled.NavList>
          {routes.map(route => {
            const isModalTrigger = Boolean(route.isModal);
            const isExternalLink = route.path?.startsWith('http') ?? false;

            const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
              onClose();

              if (isModalTrigger) {
                event.preventDefault();
                setIsQuickTipsModalOpen(true);
              }
            };

            return (
              <li key={route.label}>
                <styled.NavItem
                  href={isModalTrigger ? '' : route.path}
                  onClick={handleClick}
                  target={!isModalTrigger && isExternalLink ? '_blank' : undefined}
                  rel={!isModalTrigger && isExternalLink ? 'noopener noreferrer' : undefined}
                  role={isModalTrigger ? 'button' : 'link'}
                  aria-haspopup={isModalTrigger ? 'dialog' : undefined}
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

      {/* Render the QuickTipsModal  */}
      <QuickTipsModal
        open={isQuickTipsModalOpen}
        onClose={handleCloseQuickTipsModal}
      />
    </styled.SidebarContainer>
  );
};

export default Sidebar;
