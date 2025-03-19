import { MpInstances } from '../RequestAxios/RequestAxiosPublic';
import { unpackCompanyResponse } from './company.mapper';

const companiesUrl = '/companies';
const getCompanyUrl = (id: string) => `${companiesUrl}/${id}`;

export const getCompany = async (id: string) => {
  const response = await MpInstances.buffedInstances.crm.get(getCompanyUrl(id));
  const data: unknown = response.data;

  console.log(data);
  return unpackCompanyResponse(data);
};
