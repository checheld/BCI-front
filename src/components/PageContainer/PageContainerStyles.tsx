import styled from "styled-components";

export const PageContainerMain = styled.div.attrs({
  className: "PageContainerMain",
})<{ width?: string; margin?: string; centered?: boolean }>`
  width: ${(props) => props.width ?? "100%"};
  padding: ${(props) => props.margin ?? "2.8rem"};
  //height: 100vh !important;
  overflow: auto;
  transition: 1ms;
  ${(props) =>
    props.centered &&
    `
      display: flex;
      align-items: center;
      justify-content: center;
  `}
`;
