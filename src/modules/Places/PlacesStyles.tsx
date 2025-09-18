import { Button, Typography } from "@mui/material";
import styled from "styled-components";
import { themeSc } from "@/theme";
import LocationOffOutlinedIcon from "@mui/icons-material/LocationOffOutlined";
import LocationOn from "@mui/icons-material/LocationOn";

export const ResponsiveTableContainer = styled.div`
  width: 100%;
  overflow-x: auto;
  margin-top: 1rem;

  @media (max-width: ${themeSc.breakpoints.values.sm}px) {
    margin-top: 0.5rem;
  }
`;
export const LocationOffIcon = styled(LocationOffOutlinedIcon)`
  margin-left: 0.8rem;
  vertical-align: middle;
  color: ${themeSc.colors.main};
`;

export const LocationOnIcon = styled(LocationOn)`
  margin-left: 0.8rem;
  vertical-align: middle;
  color: ${themeSc.colors.secondary};
  cursor: pointer;
`;

// Add other responsive styled components as needed
