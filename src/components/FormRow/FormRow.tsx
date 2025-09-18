import React, { memo } from "react";
import * as styled from "../ClockListModal/ClockListModalStyles";

type FormRowProps = {
  label: string;
  required?: boolean;
  children: React.ReactNode;
};

const FormRowComponent: React.FC<FormRowProps> = ({
  label,
  required = false,
  children,
}) => (
  <styled.FormRow>
    <label>
      {label} {required && <span style={{ color: "red" }}>*</span>}
    </label>
    {children}
  </styled.FormRow>
);

const FormRow = memo(FormRowComponent);

export default FormRow;
