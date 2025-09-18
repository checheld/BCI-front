import * as React from "react";
import { toast } from "react-toastify";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import CardContent from "@mui/material/CardContent";
import {
  Autocomplete,
  Typography,
  Checkbox,
  FormControlLabel,
  CircularProgress,
  Link,
} from "@mui/material";
import CardActions from "@mui/material/CardActions";
import TextField from "@mui/material/TextField";
import * as styled from "./CompanyInfoStyles";
import { type IcompanyDetails } from "@/services/api/company/company.types";
import withBeforeAuth from "@/services/hoc/withBeforeAuth";
import { gmtOptions } from "@/services/utils/timezonesList";
import api from "@/services/api/admin";
import { parseAxiosError } from "@/services/utils/parserAxiosError";
import { AxiosError } from "axios";
import PhoneNumberInput from "@/components/PhoneNumberInput/PhoneNumberInput";

type IcompanyInfo = {
  setFormStep: React.Dispatch<React.SetStateAction<number>>;
  setCompanyData: React.Dispatch<React.SetStateAction<IcompanyDetails>>;
  companyData: IcompanyDetails;
};

const CompanyInfo = ({ companyData, setCompanyData }: IcompanyInfo) => {
  const router = useRouter();
  const [errors, setErrors] = useState({
    name: "",
    description: "",
    timezone: "",
    phoneNumber: "",
    email: "",
  });

  const [termsAgreed, setTermsAgreed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCompanyData((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handlePhoneChange = (phone: string) => {
    setCompanyData((prev) => ({ ...prev, phoneNumber: phone }));

    if (errors.phoneNumber) {
      setErrors((prev) => ({ ...prev, phoneNumber: "" }));
    }
  };

  const handleTermsChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTermsAgreed(event.target.checked);
  };

  const isButtonDisabled =
    !companyData.name.trim() ||
    !gmtOptions.some(
      (option) => option.value === companyData.timezone?.trim()
    ) ||
    !termsAgreed;

  const validateName = (name: string) => {
    if (!name.trim()) {
      return "Name is required.";
    }

    return "";
  };

  const normalizeEmail = (email: string) => {
    const cleaned = email.trim().toLowerCase();
    return cleaned.endsWith(".") ? cleaned.slice(0, -1) : cleaned;
  };

  const validateEmail = (email: string) => {
    const normalizedEmail = normalizeEmail(email);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      return "Invalid email address.";
    }

    return "";
  };

  const validatePhoneNumber = (phoneNumber: string) => {
    if (!phoneNumber.trim()) {
      return "Phone number is required.";
    }

    if (phoneNumber.length < 7) {
      return "Phone number is too short";
    }

    if (phoneNumber.length > 15) {
      return "Phone number is too long";
    }

    return "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const nameError = validateName(companyData.name);
    const emailError = validateEmail(companyData.email);

    if (nameError || emailError) {
      setErrors({
        name: nameError,
        description: "",
        timezone: "",
        phoneNumber: "",
        email: emailError,
      });
      setIsLoading(false);
      return;
    }

    const phoneNumberError = validatePhoneNumber(companyData.phoneNumber);
    if (phoneNumberError) {
      toast.error(phoneNumberError);
      setIsLoading(false);
      return;
    }

    try {
      const normalizedEmail = normalizeEmail(companyData.email);

      await api.auth.post.signup({
        name: companyData.name,
        description: companyData.description || "-",
        timezone: companyData.timezone,
        phoneNumber: companyData.phoneNumber,
        email: normalizedEmail,
      });

      toast.success("Signup successful! Redirecting to login...");
      router.push("/login");
    } catch (error) {
      console.error("Signup failed:", error);

      if (error instanceof AxiosError) {
        toast.error(parseAxiosError(error));
      } else {
        toast.error("Signup failed. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <CardContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <Typography variant='h6' textAlign='center'>
          Shift Manager Details
        </Typography>
        <TextField
          id='name'
          name='name'
          label='Name'
          size='small'
          placeholder='Example Inc.'
          required
          value={companyData.name}
          onChange={handleChange}
          error={Boolean(errors.name)}
          helperText={errors.name}
          fullWidth
        />
        <TextField
          id='description'
          name='description'
          label='(Optional) Org, Team or Company Name'
          size='small'
          placeholder='Example Inc. is a company that does things.'
          value={companyData.description}
          onChange={handleChange}
          error={Boolean(errors.description)}
          helperText={errors.description}
          fullWidth
        />
        <Autocomplete
          options={gmtOptions}
          getOptionLabel={(option) => option.label}
          value={
            gmtOptions.find(
              (option) => option.value === companyData.timezone
            ) ?? null
          }
          onChange={(_, newValue) => {
            setCompanyData((prev) => ({
              ...prev,
              timezone: newValue?.value ?? "",
            }));
            setErrors((prev) => ({ ...prev, timezone: "" }));
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              label='Timezone'
              placeholder='Select a timezone'
              size='small'
              required
              error={Boolean(errors.timezone)}
              helperText={errors.timezone}
              fullWidth
            />
          )}
        />
        <TextField
          id='email'
          name='email'
          label='Email'
          size='small'
          value={companyData.email}
          onChange={handleChange}
          error={Boolean(errors.email)}
          helperText={errors.email}
          fullWidth
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <PhoneNumberInput
            value={companyData.phoneNumber}
            error={errors.phoneNumber}
            onChange={handlePhoneChange}
          />
        </div>
      </CardContent>

      <CardContent>
        <FormControlLabel
          control={
            <Checkbox
              checked={termsAgreed}
              onChange={handleTermsChange}
              name='termsAgreed'
            />
          }
          label={
            <Typography component='span' variant='body2'>
              I agree to the{" "}
              <Link
                href='/terms'
                target='_blank'
                rel='noopener'
                sx={{
                  color: "black",
                  textDecoration: "underline",
                  "& :hover": {
                    color: "black",
                    textDecoration: "underline",
                  },
                }}
              >
                Terms
              </Link>{" "}
              &{" "}
              <Link
                href='/privacy-policy'
                target='_blank'
                rel='noopener'
                sx={{
                  color: "black",
                  textDecoration: "underline",
                  "& :hover": {
                    color: "black",
                    textDecoration: "underline",
                  },
                }}
              >
                Privacy Policy
              </Link>
            </Typography>
          }
        />
      </CardContent>

      <CardActions
        sx={{ justifyContent: "center", padding: "0 1.6rem 2rem 1.6rem" }}
      >
        <styled.PrimaryButton
          type='submit'
          variant='contained'
          disabled={isButtonDisabled}
          fullWidth
          onClick={handleSubmit}
        >
          {isLoading ? <CircularProgress /> : "Sign up"}
        </styled.PrimaryButton>
      </CardActions>
    </>
  );
};

export default withBeforeAuth(CompanyInfo);
