import * as styled from "./ClockListModalStyles";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { ClockListModalProps } from "./ClockListModal.types";
import { ClockListFormData } from "@/types/clockList";
import {
  Box,
  Checkbox,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/RemoveCircleOutlineOutlined";
import IconButton from "@mui/material/IconButton";
import { useEffect, useMemo } from "react";
import FormRow from "../FormRow/FormRow";

const MAX_ITEM_LENGTH = 24;

type ExtendedClockListFormData = ClockListFormData & {
  locationId: string;
  employeeId: string;
};

const AddTaskModal: React.FC<ClockListModalProps> = (props) => {
  const defaultValues = useMemo<ExtendedClockListFormData>(
    () => ({
      id: props.initialData?.id ?? "",
      companyId: props.initialData?.companyId ?? "",
      shiftId: props.initialData?.shiftId ?? "",
      items: props.initialData?.items ?? [{ label: "" }],
      enabled: props.initialData?.enabled ?? true,
      header: props.initialData?.header ?? "",
      body: props.initialData?.body ?? "",
      footer: props.initialData?.footer ?? "",
      button: props.initialData?.button ?? "",
      sections: props.initialData?.sections ?? "",
      locationId: "",
      employeeId: "",
    }),
    [props.initialData]
  );

  const {
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors, isDirty },
  } = useForm<ExtendedClockListFormData>({
    defaultValues,
  });

  useEffect(() => {
    if (props.isOpen) reset(defaultValues);
  }, [defaultValues, reset, props.isOpen]);

  const locationItems = props.locations.map((location) => (
    <MenuItem key={location.id} value={location.id}>
      {location.name}
    </MenuItem>
  ));

  const employeeItems = props.employees.map((employee) => (
    <MenuItem key={employee.id} value={employee.id}>
      {employee.firstName} {employee.lastName}
    </MenuItem>
  ));

  const shiftItems = props.shiftOptions.map((option) => (
    <MenuItem key={option.value} value={option.value}>
      {option.label}
    </MenuItem>
  ));

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const locationId = watch("locationId");
  const employeeId = watch("employeeId");

  const handleClickSave = (data: ExtendedClockListFormData) => {
    props.onSubmit(data);
    props.onClose();
  };

  const handleClickClose = () => {
    reset(defaultValues);
    props.onClose();
  };

  return (
    <styled.ModalOverlay isOpen={props.isOpen}>
      <styled.ModalContainer>
        <Box
          component='form'
          onSubmit={handleSubmit(handleClickSave)}
          noValidate
          display={"flex"}
          flexDirection={"column"}
          gap='0.5rem'
        >
          <FormRow label=''>
            <Controller
              name='locationId'
              control={control}
              rules={{ required: "Location is required" }}
              render={({ field, fieldState: { error } }) => (
                <FormControl fullWidth size='small' error={!!error}>
                  <InputLabel>Select location</InputLabel>
                  <Select
                    {...field}
                    label='Select location'
                    onChange={(e) => {
                      field.onChange(e);
                      props.fetchShifts(e.target.value, employeeId);
                    }}
                  >
                    {locationItems}
                  </Select>
                  {error?.message && (
                    <Typography variant='caption' color='error'>
                      {error.message}
                    </Typography>
                  )}
                </FormControl>
              )}
            />
          </FormRow>

          <FormRow label=''>
            <Controller
              name='employeeId'
              control={control}
              rules={{ required: "Employee is required" }}
              render={({ field, fieldState: { error } }) => (
                <FormControl fullWidth size='small' error={!!error}>
                  <InputLabel>Select staff</InputLabel>
                  <Select
                    {...field}
                    label='Select staff'
                    onChange={(e) => {
                      field.onChange(e);
                      props.fetchShifts(locationId, e.target.value);
                    }}
                  >
                    {employeeItems}
                  </Select>
                  {error?.message && (
                    <Typography variant='caption' color='error'>
                      {error.message}
                    </Typography>
                  )}
                </FormControl>
              )}
            />
          </FormRow>

          <FormRow label=''>
            <Controller
              name='shiftId'
              control={control}
              rules={{ required: "Shift is required" }}
              render={({ field, fieldState: { error } }) => (
                <FormControl fullWidth size='small' error={!!error}>
                  <InputLabel>Select shift</InputLabel>
                  <Select {...field} label='Select shift'>
                    {shiftItems}
                  </Select>
                  {error?.message && (
                    <Typography variant='caption' color='error'>
                      {error.message}
                    </Typography>
                  )}
                </FormControl>
              )}
            />
          </FormRow>

          <FormRow label=''>
            <Controller
              name='header'
              control={control}
              rules={{ required: "Header is required" }}
              render={({ field, fieldState: { error } }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='Header *'
                  placeholder='Header text'
                  size='small'
                  error={!!error}
                  InputLabelProps={{ shrink: true }}
                  helperText={error?.message}
                />
              )}
            />
          </FormRow>

          <FormRow label=''>
            <Controller
              name='body'
              control={control}
              rules={{ required: "Body is required" }}
              render={({ field, fieldState: { error } }) => (
                <TextField
                  {...field}
                  fullWidth
                  label='Body *'
                  size='small'
                  placeholder='Body text'
                  error={!!error}
                  InputLabelProps={{ shrink: true }}
                  helperText={error?.message}
                />
              )}
            />
          </FormRow>

          <FormRow label=''>
            <Controller
              name='footer'
              control={control}
              render={({ field }) => (
                <TextField
                  size='small'
                  {...field}
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  label='Footer'
                  placeholder='Footer text'
                />
              )}
            />
          </FormRow>

          <FormRow label=''>
            <Controller
              name='button'
              control={control}
              render={({ field }) => (
                <TextField
                  size='small'
                  {...field}
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  label='Button'
                  placeholder='Button text'
                />
              )}
            />
          </FormRow>

          <FormRow label=''>
            <Controller
              name='sections'
              control={control}
              render={({ field }) => (
                <TextField
                  size='small'
                  {...field}
                  fullWidth
                  label='Sections'
                  InputLabelProps={{ shrink: true }}
                  placeholder='Sections text'
                />
              )}
            />
          </FormRow>

          <FormRow label='Checklist Items *'>
            <styled.ItemsContainer>
              {fields.map((item, index) => (
                <styled.ItemRow key={item.id}>
                  <Controller
                    name={`items.${index}.label`}
                    control={control}
                    rules={{
                      required: "Item is required",
                      maxLength: {
                        value: MAX_ITEM_LENGTH,
                        message: `Max length is ${MAX_ITEM_LENGTH}`,
                      },
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <TextField
                          size='small'
                          {...field}
                          fullWidth
                          placeholder='Item label'
                          error={!!fieldState.error}
                          helperText={fieldState.error?.message}
                        />
                        <IconButton
                          onClick={() => remove(index)}
                          disabled={fields.length <= 1}
                        >
                          <RemoveIcon fontSize='small' />
                        </IconButton>
                      </>
                    )}
                  />
                </styled.ItemRow>
              ))}

              <styled.AddItemButton
                startIcon={<AddIcon color='success' />}
                onClick={() => append({ label: "" })}
                //size='small'
              >
                Add Item
              </styled.AddItemButton>
            </styled.ItemsContainer>
          </FormRow>

          <FormRow label=''>
            <Controller
              name='enabled'
              control={control}
              defaultValue={true}
              render={({ field }) => (
                <FormControlLabel
                  control={<Checkbox {...field} checked={field.value} />}
                  label='Enabled'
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
        </Box>
      </styled.ModalContainer>
    </styled.ModalOverlay>
  );
};

export default AddTaskModal;
