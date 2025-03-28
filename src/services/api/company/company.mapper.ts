/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { type Icompany } from './company.types';

export const unpackCompanyResponse = (data: any): Icompany => {
  const companyData = {
    ...data,
    id: data._id,
  };

  return companyData as Icompany;
};
