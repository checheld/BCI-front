import { type IshiftResponse, type Ishift } from './shift.types';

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
