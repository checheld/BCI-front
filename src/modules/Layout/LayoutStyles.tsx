import styled from 'styled-components';

export const LayoutContainer = styled.div.attrs({
  className: 'LayoutContainer',
})`
  display: flex;
  flex-direction: column;
  min-height: 100vh;

  /* Mobile styles */
  @media (max-width: 600px) {
  }

  /* Tablet styles */
  @media (min-width: 601px) and (max-width: 1024px) {
  }

  /* Desktop styles */
  @media (min-width: 1025px) {
  }
`;

export const MainContentContainer = styled.div.attrs({
  className: 'MainContentContainer',
})`
  display: flex;
  flex-direction: row;
  background: var(--background);
  flex: 1;
  overflow: hidden;

  /* Mobile styles */
  @media (max-width: 600px) {
    width: 95%;
  }

  /* Tablet styles */
  @media (min-width: 601px) and (max-width: 1024px) {
    width: 80%;
  }

  /* Desktop styles */
  @media (min-width: 1025px) {
    width: 100%;
  }
`;
