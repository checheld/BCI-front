import {
  type IshiftResponse,
  type Ishift,
  type IlocationResponse,
  type IlocationDetails,
  type IlocationDetailsResponse,
} from "./shift.types";
import { convertArrayToCamelCase } from "@/services/utils/convertKeysToCamelCase";

export const unpackShiftsResponse = (data: IshiftResponse[]): Ishift[] => {
  return data.map((item) => unpackSingleShiftResponse(item));
};

export const unpackSingleShiftResponse = (data: IshiftResponse): Ishift => {
  return {
    id: data._id,
    name: data.name,
    employeeId: data.employee_id,
    locationId: data.location_id,
    date: data.date,
    dayOfWeek: data.day_of_week,
    startTime: data.start_time,
    endTime: data.end_time,
    companyId: data.company_id,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  };
};

export const unpackLocationsResponse = (
  data: IlocationResponse
): IlocationDetails[] => {
  return Object.values(data).map((item) => unpackSingleLocationResponse(item));
};

export const unpackSingleLocationResponse = (data: {
  locationDetails: IlocationDetailsResponse;
  shifts: IshiftResponse[];
}): IlocationDetails => {
  const camelCasedShifts: Ishift[] = convertArrayToCamelCase(data.shifts); // eslint-disable-line @typescript-eslint/no-unsafe-assignment
  return {
    _id: data.locationDetails._id,
    name: data.locationDetails.name,
    lat: data.locationDetails.lat,
    lng: data.locationDetails.lng,
    address: data.locationDetails.address,
    city: data.locationDetails.city,
    country: data.locationDetails.country,
    companyId: data.locationDetails.company_id,
    createdAt: data.locationDetails.created_at,
    shifts: camelCasedShifts,
  };
};
