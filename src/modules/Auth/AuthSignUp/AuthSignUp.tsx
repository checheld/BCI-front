import * as React from "react";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import { Box, Link, Typography, useTheme, useMediaQuery } from "@mui/material";
import CompanyInfo from "./CompanyInfo";
import withBeforeAuth from "@/services/hoc/withBeforeAuth";
import { type IcompanyDetails } from "@/services/api/company/company.types";
import PageContainer from "@/components/PageContainer";
import Spacer from "@/components/Spacer";

const AuthSignUp = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

  const [formStep, setFormStep] = React.useState(1);
  const [companyData, setCompanyData] = React.useState<IcompanyDetails>({
    name: "",
    description: "",
    timezone: "",
    phoneNumber: "",
    email: "",
  });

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
            Create account
          </Typography>
          <Container
            maxWidth='sm'
            sx={{
              minWidth: isMobile ? "100%" : "30rem",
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
              <CompanyInfo
                setFormStep={setFormStep}
                companyData={companyData}
                setCompanyData={setCompanyData}
              />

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
                  Already have an account?{" "}
                  <Link
                    href='/login'
                    sx={{
                      color: "black",
                      textDecoration: "underline",
                      "& :hover": {
                        color: "black",
                        textDecoration: "underline",
                      },
                    }}
                  >
                    Log in
                  </Link>
                </Typography>
                <Typography variant={isMobile ? "body2" : "body1"}>
                  Get Support{" "}
                  <Link
                    href='https://betterclockin.com/support'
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

export default withBeforeAuth(AuthSignUp);
