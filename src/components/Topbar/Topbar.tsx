import * as React from 'react';
import { useRouter } from 'next/router';
import * as Styled from './TopbarStyles';
import { NavbarIcon } from '@/components/icons';
import MpStorage from '@/services/LocalStorage';

type TopbarProps = {
  children?: React.ReactNode;
  title?: string;
  onMenuClick: () => void;
};
const Topbar = ({ children, title, onMenuClick }: TopbarProps) => {
  const router = useRouter();

  const logout = () => {
    MpStorage.clearCacheAuthenticate();
    router.push('/login');
  };

  return (
    <Styled.TopbarContainer>
      <Styled.MenuButton onClick={onMenuClick}>
        <NavbarIcon />
      </Styled.MenuButton>
      <Styled.Title>{title}</Styled.Title>
      <Styled.Actions>
        {children}
        <Styled.LogoutButton variant='outlined' onClick={logout}>
          Logout
        </Styled.LogoutButton>
      </Styled.Actions>
    </Styled.TopbarContainer>
  );
};

export default Topbar;
