import * as React from "react";
import { useState } from "react";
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
  CssBaseline,
} from "@mui/material";
import CardActions from "@mui/material/CardActions";
import TextField from "@mui/material/TextField";
import * as styled from "./AuthLoginStyles";
import api from "@/services/api/admin";
import withBeforeAuth from "@/services/hoc/withBeforeAuth";
import PageContainer from "@/components/PageContainer";
import MpStorage from "@/services/LocalStorage";
import { Spacer } from "@/components/Spacer/SpacerStyles";
import { AxiosError } from "axios";
import { toast } from "react-toastify";
import { parseAxiosError } from "@/services/utils/parserAxiosError";

const AuthLogin = () => {
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

  const [isDisable, setIsDisable] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    otp: "",
  });
  const [errors, setErrors] = useState({
    otp: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (value.length === 6) {
      setIsDisable(false);
    } else {
      setIsDisable(true);
    }
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: typeof errors = {
      otp: "",
    };

    if (!formData.otp || formData.otp.trim() === "") {
      newErrors.otp = "Please enter your code";
    }

    if (formData.otp.length < 6) {
      newErrors.otp = "Please check your code";
    }
    setErrors(newErrors);
    const isValid = Object.values(newErrors).every(
      (errorMsg) => errorMsg === ""
    );
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }
    setIsLoading(true);
    const { otp } = formData;
    try {
      const { token } = await api.auth.post.login({ otp });
      MpStorage.saveCacheAuthenticate({ token });
      toast.success("Welcome");
      router.push("/shifts");
    } catch (error) {
      if (error instanceof AxiosError) {
        toast.error(parseAxiosError(error));
      }
      console.error("Signup failed:", error);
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
            maxWidth: isMobile ? "100%" : isTablet ? "80%" : "60%",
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
            Sign-In Now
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
                borderRadius: "12px",
                boxShadow: theme.shadows[isMobile ? 2 : 4],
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
                  <TextField
                    id='otp'
                    name='otp'
                    type='number'
                    label='Use Old Code (sent by WhatsApp)'
                    size={isMobile ? "small" : "medium"}
                    placeholder='123456'
                    value={formData.otp}
                    onChange={handleChange}
                    disabled={isLoading}
                    error={Boolean(errors.otp)}
                    helperText={errors.otp}
                    variant='outlined'
                    fullWidth
                  />
                </CardContent>
                <CardActions
                  sx={{
                    justifyContent: "center",
                    padding: isMobile ? "0 8px 16px 8px" : "0 16px 24px 16px",
                  }}
                >
                  <styled.PrimaryButton
                    type='submit'
                    variant='contained'
                    disabled={isDisable || isLoading}
                    fullWidth
                    size={isMobile ? "small" : "medium"}
                  >
                    {isLoading ? (
                      <CircularProgress size={isMobile ? 20 : 24} />
                    ) : (
                      "Verify"
                    )}
                  </styled.PrimaryButton>
                </CardActions>
              </form>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: isMobile ? "0 8px" : "0 12px",
                  flexDirection: isMobile ? "column" : "row",
                  gap: isMobile ? "8px" : 0,
                }}
              >
                <Typography variant={isMobile ? "body2" : "body1"}>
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
                <Typography variant={isMobile ? "body2" : "body1"}>
                  Get New Code{" "}
                  <Link
                    href='/resend-otp'
                    sx={{
                      color: "black",
                      textDecoration: "underline",
                      "& :hover": {
                        color: "black",
                        textDecoration: "underline",
                      },
                    }}
                  >
                    here
                  </Link>
                </Typography>
              </Box>
              <Spacer size={isMobile ? "s" : "m"} />
            </Card>
          </Container>
        </Box>
      </Box>
    </PageContainer>
  );
};

export default withBeforeAuth(AuthLogin);
