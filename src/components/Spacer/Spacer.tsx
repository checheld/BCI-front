import * as React from 'react';
import * as Styled from './SpacerStyles';
import { type Spacer as SpacerType } from './Spacer.types';

const Spacer = ({
  size = 'm',
  marginTop,
  marginRight,
  marginBottom,
  marginLeft,
}: SpacerType) => (
  <Styled.Spacer
    size={size}
    marginTop={marginTop}
    marginRight={marginRight}
    marginBottom={marginBottom}
    marginLeft={marginLeft}
  />
);

export default Spacer;
