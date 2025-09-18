import { AxiosError } from "axios";

export const parseAxiosError = (error: AxiosError): string => {
  switch (error.response?.status) {
    case 401:
      return "Access denied.";
    case 409:
      return "Email already in use.";
    case 400:
      return "Invalid input. Please check and try again.";
    case 404:
      return "Not found. Please try again.";
    case 500:
      return "Server error. Try again later.";
    default:
      return "Unexpected error. Please try again.";
  }
};
