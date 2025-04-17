import {
  type IshiftResponse, type Ishift, type ILocationResponse, type ILocationDetails,
} from './shift.types';

export const unpackShiftsResponse = (data: IshiftResponse[]): Ishift[] => {
  return data.map(item => unpackSingleShiftResponse(item));
};

export const unpackSingleShiftResponse = (data: IshiftResponse): Ishift => {
  return {
    id: data._id,
    name: data.name,
    employeeId: data.employee_id,
    locationId: data.location_id,
    date: data.date,
    startTime: data.start_time,
    endTime: data.end_time,
    companyId: data.company_id,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  };
};

export const unpackLocationsResponse = (data: ILocationResponse): ILocationDetails[] => {
  return Object.values(data).map(item => unpackSingleLocationResponse(item));
};

export const unpackSingleLocationResponse = (data: { locationDetails: ILocationDetails; shifts: any[] }): ILocationDetails => {
  return {
    _id: data.locationDetails._id,
    name: data.locationDetails.name,
    lat: data.locationDetails.lat,
    lng: data.locationDetails.lng,
    address: data.locationDetails.address,
    city: data.locationDetails.city,
    country: data.locationDetails.country,
    company_id: data.locationDetails.company_id,
    created_at: data.locationDetails.created_at,
    __v: data.locationDetails.__v,
    shifts: data.shifts,
  };
};
