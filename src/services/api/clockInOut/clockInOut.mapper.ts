import { crmUrl } from '../RequestAxios/RequestAxiosPublic';
import { type IClockInOutResponse, type IClockInOut, type IClockInOutFull } from './clockInOut.types';
import { convertKeysToCamelCase } from '@/services/utils/convertKeysToCamelCase';

type PartialClockInOut = Omit<IClockInOut,
'id' | 'timestamp' | 'locationId' | 'companyId' | 'employeeId' | 'updatedAt'
>;

export const unpackClockInOutsResponse = (data: IClockInOutResponse[]): IClockInOutFull[] => {
  return data.map(item => {
    const base: PartialClockInOut = convertKeysToCamelCase({
      phoneNumber: item.phone_number,
      lat: item.lat,
      lng: item.lng,
      selfieUrl: `${crmUrl}${item.selfie_url}`,
      inOutType: item.in_out_type,
      createdAt: item.created_at,
      createdOn: item.created_on,
      origin: item.origin,
    }) as PartialClockInOut;

    return {
      ...base,
      id: item._id,
      timestamp: new Date(item.timestamp),
      locationId: item.location_id._id,
      companyId: item.company_id._id,
      employeeId: item.employee_id._id,
      employeeName: `${item.employee_id.first_name} ${item.employee_id.last_name}`,
      updatedAt: new Date(item.updated_at),
      locationDetails: item.location_id,
      companyDetails: item.company_id,
      employeeDetails: item.employee_id,
      shiftDetails: item.shift_id ? { _id: item.shift_id } : undefined,
    };
  });
};

export const unpackSingleClockInOutResponse = (data: IClockInOutResponse) => {
  const camelCasedClockInOut = convertKeysToCamelCase(data);
  return camelCasedClockInOut as IClockInOut;
};
