import { type IemployeeResponse, type Iemployee } from "./employee.types";
import {
  convertArrayToCamelCase,
  convertKeysToCamelCase,
} from "@/services/utils/convertKeysToCamelCase";

export const unpackEmployeesResponse = (data: IemployeeResponse[]) => {
  const camelCasedEmployees = convertArrayToCamelCase(data);

  return camelCasedEmployees as Iemployee[];
};

export const unpackSingleEmployeeResponse = (data: IemployeeResponse) => {
  const camelCasedEmployee = convertKeysToCamelCase(data);

  return camelCasedEmployee as Iemployee;
};
