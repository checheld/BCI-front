/* eslint-disable @typescript-eslint/naming-convention */
import { MpInstances } from '../RequestAxios/RequestAxiosPublic';
import { unpackClockInOutsResponse, unpackSingleClockInOutResponse } from './clockInOut.mapper';
import { type IClockInOutResponse, type IClockInOutFull } from './clockInOut.types';

const clockInOutsUrl = '/clock';
const updateClockInOutUrl = (id: string) => `${clockInOutsUrl}/${id}`;

export const getClockInOuts = async () => {
  const { data } = await MpInstances.buffedInstances.crm.get<IClockInOutResponse[]>(clockInOutsUrl);
  return unpackClockInOutsResponse(data);
};

export const getFilteredClockInOuts = async (
  companyId: string,
  employeeName?: string,
  startDate?: string,
  endDate?: string,
): Promise<IClockInOutFull[]> => {
  const params = new URLSearchParams({ companyId });
  if (employeeName) {
    params.append('employeeName', employeeName);
  }

  if (startDate) {
    params.append('startDate', startDate);
  }

  if (endDate) {
    params.append('endDate', endDate);
  }

  const { data } = await MpInstances.buffedInstances.crm.get<IClockInOutResponse[]>(
    `${clockInOutsUrl}/filter?${params.toString()}`,
  );

  return unpackClockInOutsResponse(data);
};

export const createClockInOut = async ({
  timestamp,
  phoneNumber,
  lat,
  lng,
  selfieUrl,
  inOutType,
  locationId,
  companyId,
  employeeId,
}: {
  timestamp: Date;
  phoneNumber: string;
  lat: string;
  lng: string;
  selfieUrl?: string;
  inOutType: 'In' | 'Out';
  locationId: string;
  companyId: string;
  employeeId: string;
}) => {
  const { data } = await MpInstances.buffedInstances.crm.post<IClockInOutResponse>(clockInOutsUrl, {
    timestamp,
    phone_number: phoneNumber,
    lat,
    lng,
    selfie_url: selfieUrl,
    in_out_type: inOutType,
    location_id: locationId,
    company_id: companyId,
    employee_id: employeeId,
  });
  return unpackSingleClockInOutResponse(data);
};

export const updateClockInOut = async ({
  id,
  timestamp,
  phoneNumber,
  lat,
  lng,
  selfieUrl,
  inOutType,
  locationId,
}: {
  id: string;
  timestamp?: Date;
  phoneNumber?: string;
  lat?: string;
  lng?: string;
  selfieUrl?: string;
  inOutType?: 'In' | 'Out';
  locationId?: string;
}) => {
  const { data } = await MpInstances.buffedInstances.crm.put<IClockInOutResponse>(updateClockInOutUrl(id), {
    timestamp,
    phone_number: phoneNumber,
    lat,
    lng,
    selfie_url: selfieUrl,
    in_out_type: inOutType,
    location_id: locationId,
  });
  return data;
};

export const deleteClockInOut = async (id: string) => {
  const data = await MpInstances.buffedInstances.crm.delete(updateClockInOutUrl(id));
  return data;
};
