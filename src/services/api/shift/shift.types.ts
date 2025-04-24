export type IshiftResponse = {
  _id: string;
  name: string;
  employee_id: string;
  location_id: string;
  date: string;
  day_of_week: string;
  start_time: string;
  end_time: string;
  company_id: string;
  created_at: Date;
  updated_at: Date;
};

export type Ishift = {
  id: string;
  name: string;
  employeeId: string;
  locationId: string;
  date: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  companyId: string;
  createdAt: Date;
  updatedAt: Date;
};

export type IlocationResponse = Record<string, {
  locationDetails: IlocationDetailsResponse;
  shifts: any[];
}>;

export type IlocationDetailsResponse = {
  _id: string;
  name: string;
  lat: string;
  lng: string;
  address: string;
  city: string;
  country: string;
  company_id: {
    _id: string;
    name: string;
    description: string;
    timezone: string;
    created_at: string;
  };
  created_at: string;
  shifts: IshiftResponse[];
};

export type IlocationDetails = {
  _id: string;
  name: string;
  lat: string;
  lng: string;
  address: string;
  city: string;
  country: string;
  companyId: {
    _id: string;
    name: string;
    description: string;
    timezone: string;
    created_at: string;
  };
  createdAt: string;
  shifts: any[];
};

export type IcompanyInfo = {
  _id: string;
  name: string;
  description: string;
  timezone: string;
  created_at: string;
};

export type AssignedShift = {
  assignmentId: string;
  staffId: string;
  date: string;
  startTime: string;
  endTime: string;
  name: string;
  employeeId: string;
  employeeName: string;
};
