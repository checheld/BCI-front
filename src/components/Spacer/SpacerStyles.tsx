import styled from 'styled-components';

const sizeToPixels = (size: string) =>
  ({
    xxxxl: '6.4rem',
    xxxl: '4.8rem',
    xxl: '4rem',
    xl: '3.2rem',
    l: '2.4rem',
    m: '1.6rem',
    s: '0.8rem',
    xs: '0.4rem',
  })[size] ?? '0';

export const Spacer = styled.div.attrs({
  className: 'Spacer',
})<{
  size?: string;
  marginTop?: string;
  marginRight?: string;
  marginBottom?: string;
  marginLeft?: string;
}>`
  height: ${props => sizeToPixels(props.size!)};
  min-height: ${props => sizeToPixels(props.size!)};
  margin-top: ${props => sizeToPixels(props.marginTop!) ?? '0'};
  margin-right: ${props => sizeToPixels(props.marginRight!) ?? '0'};
  margin-bottom: ${props => sizeToPixels(props.marginBottom!) ?? '0'};
  margin-left: ${props => sizeToPixels(props.marginLeft!) ?? '0'};
`;
