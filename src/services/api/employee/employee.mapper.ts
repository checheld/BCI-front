import { type IemployeeResponse, type Iemployee } from './employee.types';
import { converArrayToCamelCase, convertKeysToCamelCase } from '@/services/utils/convertKeysToCamelCase';

export const unpackEmployeesResponse = (data: IemployeeResponse[]) => {
  const camelCasedEmployees = converArrayToCamelCase(data); // eslint-disable-line @typescript-eslint/no-unsafe-assignment

  return camelCasedEmployees as Iemployee[];
};

export const unpackSingleEmployeeResponse = (data: IemployeeResponse) => {
  const camelCasedEmployee = convertKeysToCamelCase(data);

  return camelCasedEmployee as Iemployee;
};
