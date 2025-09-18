/* eslint-disable @typescript-eslint/naming-convention */
import { MpInstances } from "../RequestAxios/RequestAxiosPublic";
import {
  unpackShiftsResponse,
  unpackSingleShiftResponse,
  unpackLocationsResponse,
} from "./shift.mapper";
import { type IshiftResponse, type IlocationResponse } from "./shift.types";

const shiftsUrl = "/shifts";
const updateShiftUrl = (id: string) => `${shiftsUrl}/${id}`;
const shiftsByCompanyUrl = (companyId: string) =>
  `${shiftsUrl}/company/${companyId}`;
const weeklyShiftByCompanyUrl = (companyId: string, currentDate: Date) =>
  `${shiftsUrl}/weekly/location-matrix/company/${companyId}?date=${currentDate.toISOString()}`;

export const getShifts = async () => {
  const { data } =
    await MpInstances.buffedInstances.crm.get<IshiftResponse[]>(shiftsUrl);
  return unpackShiftsResponse(data);
};

export const getShiftById = async (id: string) => {
  const { data } = await MpInstances.buffedInstances.crm.get<IshiftResponse>(
    updateShiftUrl(id)
  );
  return unpackSingleShiftResponse(data);
};

export const getShiftsByCompany = async (
  companyId: string,
  params?: { locationId?: string; employeeId?: string }
) => {
  const query = new URLSearchParams();
  if (params?.locationId) {
    query.append("locationId", params.locationId);
  }

  if (params?.employeeId) {
    query.append("employeeId", params.employeeId);
  }

  const queryString = query.toString();
  const url = queryString
    ? `${shiftsByCompanyUrl(companyId)}?${queryString}`
    : shiftsByCompanyUrl(companyId);

  const { data } =
    await MpInstances.buffedInstances.crm.get<IshiftResponse[]>(url);
  return unpackShiftsResponse(data);
};

export const getWeeklyShiftMatrixByCompany = async (
  companyId: string,
  currentDate: Date
) => {
  const { data } = await MpInstances.buffedInstances.crm.get<IlocationResponse>(
    weeklyShiftByCompanyUrl(companyId, currentDate)
  );
  return unpackLocationsResponse(data);
};

export const createShift = async ({
  employeeId,
  locationId,
  name,
  date,
  dayOfWeek,
  startTime,
  endTime,
  companyId,
}: {
  name: string;
  employeeId: string;
  locationId: string;
  date: string;
  dayOfWeek: string;
  startTime: Date;
  endTime: Date;
  companyId: string;
}) => {
  const { data } = await MpInstances.buffedInstances.crm.post<IshiftResponse>(
    shiftsUrl,
    {
      name,
      employee_id: employeeId,
      location_id: locationId,
      date,
      day_of_week: dayOfWeek,
      start_time: startTime,
      end_time: endTime,
      company_id: companyId,
    }
  );
  return unpackSingleShiftResponse(data);
};

export const updateShift = async ({
  id = "",
  employeeId,
  locationId,
  date,
  name,
  dayOfWeek,
  startTime,
  endTime,
  companyId,
}: {
  id?: string;
  name?: string;
  employeeId?: string;
  locationId: string;
  date: string;
  dayOfWeek: string;
  startTime?: Date;
  endTime?: Date;
  companyId?: string;
}) => {
  const { data } = await MpInstances.buffedInstances.crm.put<IshiftResponse>(
    updateShiftUrl(id),
    {
      employee_id: employeeId,
      location_id: locationId,
      date,
      name,
      day_of_week: dayOfWeek,
      start_time: startTime,
      end_time: endTime,
      company_id: companyId,
    }
  );
  return unpackSingleShiftResponse(data);
};

export const deleteShift = async (id: string) => {
  const data = await MpInstances.buffedInstances.crm.delete(updateShiftUrl(id));
  return data;
};
