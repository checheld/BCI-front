import * as styled from "./EmployeeModalStyles";
import { useEffect, useMemo } from "react";
import { Iemployee } from "@/services/api/employee/employee.types";
import { Controller, useForm } from "react-hook-form";
import FormRow from "../FormRow/FormRow";
import { Box, TextField } from "@mui/material";
import Modal from "../Modal/Modal";
import PhoneNumberInput from "../PhoneNumberInput/PhoneNumberInput";

type TEmployeeModalProps = {
  employeeId?: string;
  isOpen: boolean;
  employee: IEmployeeFormData;
  onSubmit: (id: string, data: IEmployeeFormData) => void;
  onClose: () => void;
};

export interface IEmployeeFormData {
  firstName: string;
  lastName: string;
  phoneNumber: string;
}

const EmployeeModal: React.FC<TEmployeeModalProps> = (props) => {
  const modalTitle = props.employeeId ? "Update employee" : "Add employee";
  const defaultValues = useMemo<IEmployeeFormData>(
    () => ({
      firstName: props.employee.firstName ?? "",
      lastName: props.employee.lastName ?? "",
      phoneNumber: props.employee.phoneNumber ?? "",
    }),
    [props.employee]
  );

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors, isDirty },
  } = useForm<IEmployeeFormData>({
    defaultValues,
  });

  useEffect(() => {
    if (props.isOpen) reset(defaultValues);
  }, [defaultValues, reset, props.isOpen]);

  const handleClickSave = (data: IEmployeeFormData) => {
    if (props.employeeId) {
      props.onSubmit(props.employeeId, data);
    }
  };

  const handleClickClose = () => {
    reset(defaultValues);
    props.onClose();
  };

  return (
    <Modal open={props.isOpen} onClose={props.onClose} title={modalTitle}>
      <styled.ModalContent>
        <styled.ModalForm onSubmit={handleSubmit(handleClickSave)}>
          <FormRow label=''>
            <Controller
              name='firstName'
              control={control}
              rules={{ required: "First name is required" }}
              render={({ field, fieldState: { error } }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='First Name *'
                  placeholder='Enter employee Name'
                  //size='small'
                  error={Boolean(error)}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  helperText={error?.message}
                />
              )}
            />
          </FormRow>

          <FormRow label=''>
            <Controller
              name='lastName'
              control={control}
              rules={{ required: "Last name is required" }}
              render={({ field, fieldState: { error } }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='Last Name *'
                  placeholder='Enter employee Last Name'
                  //size='small'
                  error={Boolean(error)}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  helperText={error?.message}
                />
              )}
            />
          </FormRow>

          <FormRow label=''>
            <Controller
              name='phoneNumber'
              control={control}
              rules={{ required: "Phone number name is required" }}
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <PhoneNumberInput
                  value={value}
                  onChange={onChange}
                  error={error?.message}
                />
              )}
            />
          </FormRow>
          <styled.ModalFooter>
            <styled.SecondaryButton onClick={handleClickClose}>
              Cancel
            </styled.SecondaryButton>
            <styled.PrimaryButton disabled={!isDirty} type='submit'>
              Save
            </styled.PrimaryButton>
          </styled.ModalFooter>
        </styled.ModalForm>
      </styled.ModalContent>
    </Modal>
  );
};

export default EmployeeModal;
