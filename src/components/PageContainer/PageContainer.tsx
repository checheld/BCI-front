import * as React from "react";
import * as Styled from "./PageContainerStyles";

type PageContainerProps = {
  children: React.ReactNode;
  width?: string;
  margin?: string;
  centered?: boolean;
};

const PageContainer = ({
  children,
  width,
  margin,
  centered,
}: PageContainerProps) => (
  <Styled.PageContainerMain margin={margin} width={width} centered={centered}>
    {children}
  </Styled.PageContainerMain>
);

export default PageContainer;
