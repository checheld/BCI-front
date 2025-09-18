import * as React from "react";
import { toast } from "react-toastify";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import {
  CircularProgress,
  Typography,
  Box,
  Link,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import CardActions from "@mui/material/CardActions";
import "intl-tel-input/build/css/intlTelInput.css";
import intlTelInput from "intl-tel-input";
import * as styled from "./AuthResendStyles";
import api from "@/services/api/admin";
import withBeforeAuth from "@/services/hoc/withBeforeAuth";
import PageContainer from "@/components/PageContainer";
import MpStorage from "@/services/LocalStorage";
import { Spacer } from "@/components/Spacer/SpacerStyles";
import PhoneNumberInput from "@/components/PhoneNumberInput/PhoneNumberInput";

type IntlTelInputInstance = {
  destroy: () => void;
  getNumber: (format?: number) => string;
};

const AuthResend = () => {
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [isDisable, setIsDisable] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    otp: "",
    phoneNumber: "",
  });
  const [errors, setErrors] = useState({
    otp: "",
    phoneNumber: "",
  });

  const handleChange = (phone: string) => {
    if (phone.length > 2) {
      setIsDisable(false);
    } else {
      setIsDisable(true);
    }

    setFormData((prev) => ({ ...prev, phoneNumber: phone }));

    if (errors.phoneNumber) {
      setErrors((prev) => ({ ...prev, phoneNumber: "" }));
    }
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
    setIsDisable(true);
    const { phoneNumber } = formData;

    const phoneNumberError = validatePhoneNumber(phoneNumber);

    if (phoneNumberError) {
      //toast.error(phoneNumberError);
      setErrors({
        otp: "",
        phoneNumber: phoneNumberError,
      });
      setIsLoading(false);
      return;
    }

    let formattedPhoneNumber = phoneNumber;

    try {
      const res = await api.auth.post.resendOtp({
        phoneNumber: formattedPhoneNumber,
      });
      //console.log({ res });
      toast.success("OTP sent successfully");
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (error) {
      console.error("Resend failed:", error);
      if (error instanceof Error) {
        toast.error("Invalid phone number");
      } else {
        toast.error("Failed to resend OTP");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageContainer width='97%'>
      <Box
        sx={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: isMobile ? "0 16px" : "0 24px",
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: "100%",
            maxWidth: isMobile ? "100%" : "50rem",
          }}
        >
          <Typography
            variant={isMobile ? "h5" : "h4"}
            sx={{
              position: "absolute",
              top: isMobile ? "-5rem" : "-7.2rem",
              left: "50%",
              transform: "translateX(-50%)",
              whiteSpace: "nowrap",
            }}
          >
            Send Login Code
          </Typography>
          <Container
            maxWidth='sm'
            sx={{
              width: "100%",
              minWidth: isMobile ? "unset" : "30rem",
              padding: 0,
            }}
          >
            <Card
              sx={{
                padding: isMobile ? "16px" : "24px",
              }}
            >
              <form onSubmit={handleSubmit}>
                <CardContent
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: isMobile ? "1.5rem" : "2.8rem",
                    padding: isMobile ? "8px" : "16px",
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <PhoneNumberInput
                      value={formData.phoneNumber}
                      error={errors.phoneNumber}
                      onChange={handleChange}
                    />
                  </div>
                </CardContent>
                <CardActions
                  sx={{
                    justifyContent: "center",
                    padding: "0 1.6rem 2rem 1.6rem",
                  }}
                >
                  <styled.PrimaryButton
                    type='submit'
                    variant='contained'
                    disabled={isDisable || isLoading}
                    fullWidth
                  >
                    {isLoading ? <CircularProgress /> : "Resend"}
                  </styled.PrimaryButton>
                </CardActions>
              </form>
              <Typography variant='body2' sx={{ ml: "1.2rem" }}>
                Don't have an account?{" "}
                <Link
                  href='/signup'
                  sx={{
                    color: "black",
                    textDecoration: "underline",
                    "& :hover": {
                      color: "black",
                      textDecoration: "underline",
                    },
                  }}
                >
                  Sign up
                </Link>
              </Typography>
              <Spacer size='m' />
            </Card>
          </Container>
        </Box>
      </Box>
    </PageContainer>
  );
};

export default withBeforeAuth(AuthResend);
