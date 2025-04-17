/* eslint-disable @typescript-eslint/naming-convention */
import { MpInstances } from '../RequestAxios/RequestAxiosPublic';
import { unpackShiftsResponse, unpackSingleShiftResponse, unpackLocationsResponse } from './shift.mapper';
import { type IshiftResponse, type ILocationResponse } from './shift.types';

const shiftsUrl = '/shifts';
const updateShiftUrl = (id: string) => `${shiftsUrl}/${id}`;
const shiftsByCompanyUrl = (companyId: string) => `${shiftsUrl}/company/${companyId}`;
const weeklyShiftByCompanyUrl = (companyId: string) => `${shiftsUrl}/weekly/location-matrix/company/${companyId}`;

export const getShifts = async () => {
  const { data } = await MpInstances.buffedInstances.crm.get<IshiftResponse[]>(shiftsUrl);
  return unpackShiftsResponse(data);
};

export const getShiftById = async (id: string) => {
  const { data } = await MpInstances.buffedInstances.crm.get<IshiftResponse>(updateShiftUrl(id));
  return unpackSingleShiftResponse(data);
};

export const getShiftsByCompany = async (companyId: string) => {
  const { data } = await MpInstances.buffedInstances.crm.get<IshiftResponse[]>(shiftsByCompanyUrl(companyId));
  return unpackShiftsResponse(data);
};

export const getWeeklyShiftMatrixByCompany = async (companyId: string) => {
  const { data } = await MpInstances.buffedInstances.crm.get<ILocationResponse>(weeklyShiftByCompanyUrl(companyId));

  console.log({ data });
  return unpackLocationsResponse(data);
};


export const createShift = async ({
  employeeId,
  locationId,
  name,
  date,
  startTime,
  endTime,
  companyId,
}: {
  name: string;
  employeeId: string;
  locationId: string;
  date: String;
  startTime: Date;
  endTime: Date;
  companyId: string;
}) => {
  const { data } = await MpInstances.buffedInstances.crm.post<IshiftResponse>(shiftsUrl, {
    name: name,
    employee_id: employeeId,
    location_id: locationId,
    date,
    start_time: startTime,
    end_time: endTime,
    company_id: companyId,
  });
  return unpackSingleShiftResponse(data);
};

export const updateShift = async ({
  id,
  employeeId,
  locationId,
  date,
  startTime,
  endTime,
  companyId,
}: {
  id: string;
  employeeId?: string;
  locationId: string;
  date: string;
  startTime?: string;
  endTime?: string;
  companyId?: string;
}) => {
  const { data } = await MpInstances.buffedInstances.crm.put<IshiftResponse>(updateShiftUrl(id), {
    employee_id: employeeId,
    location_id: locationId,
    date,
    start_time: startTime,
    end_time: endTime,
    company_id: companyId,
  });
  return unpackSingleShiftResponse(data);
};

export const deleteShift = async (id: string) => {
  const data = await MpInstances.buffedInstances.crm.delete(updateShiftUrl(id));
  return data;
};
