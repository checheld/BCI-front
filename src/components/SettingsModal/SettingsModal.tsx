import * as React from "react";
import {
  Box,
  Typography,
  Link,
  FormControl,
  InputLabel,
  TextField,
} from "@mui/material";
import * as styled from "./SettingsModalStyles";
import { useAdminStore } from "@/services/store/adminStore/AdminStoreContext";
import { Modal } from "@/components/Modal";
import { Controller, useForm } from "react-hook-form";
import FormRow from "../FormRow/FormRow";
import PhoneNumberInput from "../PhoneNumberInput/PhoneNumberInput";
import { updateCompany } from "@/services/api/company/company";
import { toast } from "react-toastify";

type SettingsModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export type TUserSettingsFormData = {
  companyId?: string;
  email?: string;
  name?: string;
  staffManagerName?: string;
  staffManagerWhatsappNumber: string;
  whatsappPhone?: string;
  address?: string;
};

const SettingsModal = ({ isOpen, onClose }: SettingsModalProps) => {
  const { user, company, setCompany } = useAdminStore();

  const defaultValues = React.useMemo<TUserSettingsFormData>(
    () => ({
      companyId: user?.companyId ?? "",
      email: company?.email ?? "",
      name: company?.name ?? "",
      role: user?.role ?? "",
      whatsappPhone: user?.whatsappPhone ?? "",
      staffManagerName: "",
      staffManagerWhatsappNumber: company?.phone_number ?? "",
      address: "",
    }),
    [user, company]
  );

  const {
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors, isDirty },
  } = useForm<TUserSettingsFormData>({
    defaultValues,
  });

  // const [name, setName] = React.useState("");
  // const [email, setEmail] = React.useState("");
  // const [address, setAddress] = React.useState("");
  // const [staffManagerName, setStaffManagerName] = React.useState("");
  // const [staffManagerWhatsApp, setStaffManagerWhatsApp] = React.useState("");

  const [selfieRequired, setSelfieRequired] = React.useState(true);
  const [locationRequired, setLocationRequired] = React.useState(true);

  // React.useEffect(() => {
  //   if (user) {
  //     setStaffManagerName(user.name);
  //     setStaffManagerWhatsApp(user.whatsappPhone);
  //   }

  //   if (company) {
  //     setName(company.name || "");
  //     setAddress("");
  //     setEmail(company.email || "");
  //   }
  // }, [isOpen, user, company]);

  // const handleStaffManagerNameChange = (
  //   e: React.ChangeEvent<HTMLInputElement>
  // ) => {
  //   setStaffManagerName(e.target.value);
  // };

  // const handleStaffManagerWhatsAppChange = (
  //   e: React.ChangeEvent<HTMLInputElement>
  // ) => {
  //   setStaffManagerWhatsApp(e.target.value.replaceAll(/\D/g, ""));
  // };

  const handleSave = async (data: TUserSettingsFormData) => {
    // TODO: exam: api.company.update(company.id, { name, address, email });
    try {
      const res = await updateCompany(data);
      setCompany(res);

      toast.success("Company successfully updated");
      onClose();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Modal open={isOpen} onClose={onClose} title='Settings'>
      <styled.ModalContent>
        <Box
          component='form'
          onSubmit={handleSubmit(handleSave)}
          noValidate
          display={"flex"}
          flexDirection={"column"}
          gap='1rem'
        >
          <styled.CheckboxRow>
            <label>
              <input
                type='checkbox'
                checked={selfieRequired}
                onChange={() => {
                  setSelfieRequired(!selfieRequired);
                }}
                disabled
              />
              Selfie at clock-in / clock-out
            </label>
            <Typography
              variant='caption'
              color='textSecondary'
              sx={{ display: "block", mt: "0.4rem" }}
            >
              Can't be disabled on your plan
            </Typography>
          </styled.CheckboxRow>
          <styled.CheckboxRow>
            <label>
              <input
                type='checkbox'
                checked={locationRequired}
                onChange={() => {
                  setLocationRequired(!locationRequired);
                }}
                disabled
              />
              Record Location at clock-in / clock-out
            </label>
            <Typography
              variant='caption'
              color='textSecondary'
              sx={{ display: "block", mt: "0.4rem" }}
            >
              Can't be disabled on your plan
            </Typography>
          </styled.CheckboxRow>

          <FormRow label=''>
            <Controller
              name='name'
              control={control}
              rules={{ required: "Name is required" }}
              render={({ field, fieldState: { error } }) => (
                <FormControl fullWidth size='small' error={Boolean(error)}>
                  <TextField
                    {...field}
                    fullWidth
                    label='Name (Business or Legal Name)'
                    placeholder='Enter your name'
                    error={Boolean(error)}
                    InputLabelProps={{ shrink: true }}
                    helperText={error?.message}
                  />
                </FormControl>
              )}
            />
          </FormRow>

          <FormRow label=''>
            <Controller
              name='email'
              control={control}
              rules={{ required: "email is required" }}
              render={({ field, fieldState: { error } }) => (
                <FormControl fullWidth size='small' error={Boolean(error)}>
                  <TextField
                    {...field}
                    fullWidth
                    label='Your billing email address'
                    placeholder='Enter your email'
                    error={Boolean(error)}
                    InputLabelProps={{ shrink: true }}
                    helperText={error?.message}
                  />
                </FormControl>
              )}
            />
          </FormRow>

          {/* <FormRow label=''>
            <Controller
              name='staffManagerName'
              control={control}
              render={({ field }) => (
                <FormControl fullWidth size='small'>
                  <TextField
                    {...field}
                    fullWidth
                    label={`Staff Manager's Name`}
                    placeholder='Enter manager name'
                    InputLabelProps={{ shrink: true }}
                  />
                </FormControl>
              )}
            />
          </FormRow> */}

          <FormRow label=''>
            <Controller
              name='staffManagerWhatsappNumber'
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

          {/* <FormRow label=''>
            <Controller
              name='address'
              control={control}
              render={({ field }) => (
                <FormControl fullWidth size='small'>
                  <TextField
                    {...field}
                    fullWidth
                    label='Your billing email address'
                    placeholder='Enter your address'
                    InputLabelProps={{ shrink: true }}
                  />
                </FormControl>
              )}
            />
          </FormRow> */}

          {/* <styled.Input
          type='text'
          placeholder='Name (Business or Legal Name)'
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            }}
            />
            <styled.Input
            type='text'
            placeholder="Staff Manager's Name"
            value={staffManagerName}
            onChange={handleStaffManagerNameChange}
            />
            <styled.Input
            type='text'
            placeholder="Staff Manager's WhatsApp"
            value={staffManagerWhatsApp}
            onChange={handleStaffManagerWhatsAppChange}
            inputMode='numeric'
            pattern='[0-9]*'
            />
            <styled.Input
          type='text'
          placeholder='Billing Address'
          value={address}
          onChange={(e) => {
            setAddress(e.target.value);
            }}
            />
            <styled.Input
            type='email'
            placeholder='Your billing email address'
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              }}
              /> */}

          <styled.Footer>
            <Box sx={{ mb: 2 }}>
              <Typography variant='body2'>
                Get support{" "}
                <Link
                  href='https://betterclockin.com/support'
                  target='_blank'
                  rel='noopener noreferrer'
                  color='primary'
                  underline='hover'
                >
                  here
                </Link>
                , or email: help@BetterClockin.com
              </Typography>
            </Box>
            <Box sx={{ mb: 2 }}>
              <Typography variant='body2'>
                Review our{" "}
                <Link
                  href='/terms'
                  target='_blank'
                  rel='noopener noreferrer'
                  color='primary'
                  underline='hover'
                >
                  Terms
                </Link>
                {" & "}
                <Link
                  href='/privacy-policy'
                  target='_blank'
                  rel='noopener noreferrer'
                  color='primary'
                  underline='hover'
                >
                  Privacy Policy
                </Link>
              </Typography>
            </Box>
            <styled.ModalFooter>
              {/* <button onClick={onClose}>Cancel</button>
            <button
            className='primary'
            onClick={handleSave}
            disabled={!isDirty}
            >
            Save Changes
            </button> */}
              <styled.SecondaryButton onClick={onClose}>
                Cancel
              </styled.SecondaryButton>
              <styled.PrimaryButton disabled={!isDirty} type='submit'>
                Save
              </styled.PrimaryButton>
            </styled.ModalFooter>
          </styled.Footer>
        </Box>
      </styled.ModalContent>
    </Modal>
  );
};

export default SettingsModal;
