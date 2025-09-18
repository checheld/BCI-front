import * as React from "react";
import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  CircularProgress,
  FormHelperText,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { format, parseISO } from "date-fns";
import { toast } from "react-toastify";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import * as styled from "./ShiftModalStyles";
import { type Ishift } from "@/services/api/shift/shift.types";
import { type Iemployee } from "@/services/api/employee/employee.types";
import { type LocationShift, type AssignedShift } from "@/types/shift";

type ShiftForm = {
  name: string;
  employeeId: string;
  locationId: string;
  date: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
};

type ShiftModalProps = {
  open: boolean;
  onClose: () => void;
  onSubmit: (shiftData: any) => Promise<void>;
  shift?: AssignedShift | undefined;
  employees: Iemployee[];
  companyId: string;
  locationId: string;
  initialDate?: string | undefined;
  initialDay?: string | undefined;
  locations: LocationShift[];
};

const ShiftModal: React.FC<ShiftModalProps> = ({
  open,
  onClose,
  onSubmit,
  shift,
  employees,
  companyId,
  locationId,
  initialDate,
  initialDay,
  locations,
}) => {
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors, isDirty },
  } = useForm<ShiftForm>({
    defaultValues: {
      name: "",
      employeeId: "",
      locationId,
      date: initialDate ?? "",
      dayOfWeek: initialDay ?? "",
      startTime: "",
      endTime: "",
    },
  });

  const [isLoading, setIsLoading] = React.useState(false);

  React.useEffect(() => {
    if (shift) {
      // console.log("Resetting form with shift data:", shift);
      reset({
        name: shift.name || "",
        employeeId: shift.employeeId,
        locationId: shift.locationId,
        date: shift.date || "",
        dayOfWeek: shift.date ? format(parseISO(shift.date), "EEEE") : "",
        startTime: shift.startTime ?? "",
        endTime: shift.endTime ?? "",
      });
    } else {
      reset({
        name: "",
        employeeId: "",
        locationId,
        date: initialDate ?? "",
        dayOfWeek: initialDay ?? "",
        startTime: "",
        endTime: "",
      });
    }
  }, [shift, open, initialDate, locationId, reset]);

  const onSubmitHandler: SubmitHandler<ShiftForm> = async (data) => {
    setIsLoading(true);
    try {
      const shiftPayload = {
        ...data,
        id: shift?.assignmentId,
        companyId,
      };

      await onSubmit(shiftPayload);
      onClose();
    } catch (error) {
      console.error("Failed to save shift:", error);
      toast.error("Failed to save shift");
    } finally {
      setIsLoading(false);
    }
  };

  const validateEndTime = (endTime: string, { startTime }: ShiftForm) => {
    if (startTime && endTime && startTime >= endTime) {
      return "End time must be after start time";
    }

    return true;
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby='shift-modal-title'
      aria-describedby='shift-modal-description'
    >
      <Box
        sx={{
          position: "absolute" as const,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "40rem",
          bgcolor: "background.paper",
          // border: "2px solid #000",
          borderRadius: "0.8rem",
          boxShadow: "1.4rem",
          p: "2rem",
        }}
      >
        {/* //TODO В проекте нет единообразия использования иконки крестика для
        закрытия. Необходимо уточнить у клиента */}
        {/* <IconButton
          aria-label='close'
          onClick={onClose}
          sx={{
            position: "absolute",
            right: "0.4rem",
            top: "0.4rem",
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton> */}
        <Typography id='shift-modal-title' variant='h6' component='h2'>
          {shift ? "Edit Shift" : "Create Shift"}
        </Typography>
        {initialDate && (
          <Typography gutterBottom>
            {format(parseISO(initialDate), "EEEE")}
          </Typography>
        )}
        <Box
          component='form'
          onSubmit={handleSubmit(onSubmitHandler)}
          noValidate
          sx={{ mt: "1rem" }}
        >
          <Controller
            name='name'
            control={control}
            rules={{ required: "Shift name is required" }}
            render={({ field }) => (
              <TextField
                {...field}
                margin='normal'
                required
                fullWidth
                id='name'
                label='Shift Name'
                error={Boolean(errors.name)}
                helperText={errors.name?.message}
                disabled={isLoading}
              />
            )}
          />
          <FormControl
            fullWidth
            margin='normal'
            required
            error={Boolean(errors.employeeId)}
            disabled={isLoading}
          >
            <InputLabel id='employee-select-label'>Employee</InputLabel>
            <Controller
              name='employeeId'
              control={control}
              rules={{ required: "Employee assignment is required" }}
              render={({ field }) => (
                <Select
                  {...field}
                  labelId='employee-select-label'
                  id='employeeId'
                  label='Employee'
                >
                  {employees.map((employee) => (
                    <MenuItem key={employee.id} value={employee.id}>
                      {`${employee.firstName} ${employee.lastName}`}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />
            {errors.employeeId && (
              <FormHelperText>{errors.employeeId.message}</FormHelperText>
            )}
          </FormControl>
          <FormControl
            fullWidth
            margin='normal'
            required
            error={Boolean(errors.locationId)}
            disabled={isLoading}
          >
            <InputLabel id='location-select-label'>Location</InputLabel>
            <Controller
              name='locationId'
              control={control}
              rules={{ required: "Location assignment is required" }}
              render={({ field }) => (
                <Select
                  {...field}
                  labelId='location-select-label'
                  id='locationId'
                  label='Location'
                >
                  {locations.map((location) => (
                    <MenuItem key={location._id} value={location._id}>
                      {location.name}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />
            {errors.locationId && (
              <FormHelperText>{errors.locationId.message}</FormHelperText>
            )}
          </FormControl>
          <Controller
            name='startTime'
            control={control}
            rules={{ required: "Start time is required" }}
            render={({ field }) => (
              <TextField
                {...field}
                margin='normal'
                required
                fullWidth
                id='startTime'
                label='Start Time'
                type='time'
                InputLabelProps={{ shrink: true }}
                inputProps={{ step: 300 }}
                error={Boolean(errors.startTime)}
                helperText={errors.startTime?.message}
                disabled={isLoading}
              />
            )}
          />
          <Controller
            name='endTime'
            control={control}
            rules={{
              required: "End time is required",
              validate: validateEndTime,
            }}
            render={({ field }) => (
              <TextField
                {...field}
                margin='normal'
                required
                fullWidth
                id='endTime'
                label='End Time'
                type='time'
                InputLabelProps={{ shrink: true }}
                inputProps={{ step: 300 }}
                error={Boolean(errors.endTime)}
                helperText={errors.endTime?.message}
                disabled={isLoading}
              />
            )}
          />

          <styled.ModalFooter>
            <styled.SecondaryButton onClick={onClose}>
              Cancel
            </styled.SecondaryButton>
            <styled.PrimaryButton
              disabled={!isDirty || isLoading}
              type='submit'
            >
              {isLoading ? (
                <CircularProgress size={24} />
              ) : shift ? (
                "Save Changes"
              ) : (
                "Create Shift"
              )}
            </styled.PrimaryButton>
          </styled.ModalFooter>
        </Box>
      </Box>
    </Modal>
  );
};

export default ShiftModal;
