/* eslint-disable @typescript-eslint/naming-convention */
export type IClockInOut = {
  id: string;
  timestamp: Date;
  phoneNumber: string;
  lat: string;
  lng: string;
  selfieUrl?: string;
  inOutType: 'In' | 'Out';
  locationId: string;
  companyId: string;
  employeeId: string;
  createdAt: string;
  createdOn: number;
  origin: 'WSP' | 'Manual';
  updatedAt: Date;
};

export type IClockInOutResponse = {
  _id: string;
  timestamp: string;
  phone_number: string;
  lat: string;
  lng: string;
  selfie_url?: string;
  in_out_type: 'In' | 'Out';
  location_id: {
    _id: string;
    name: string;
    lat: string;
    lng: string;
    address: string;
    city: string;
    country: string;
    company_id: string;
    created_at: string;
  };
  shift_id: string;
  company_id: {
    _id: string;
    name: string;
    description: string;
    timezone: string;
    created_at: string;
  };
  employee_id: {
    _id: string;
    first_name: string;
    last_name: string;
    phone_number: string;
    company_id: string;
    created_at: string;
  };
  created_at: string;
  created_on: number;
  origin: 'WSP' | 'Manual';
  updated_at: string;
};

export type IClockInOutFull = IClockInOut & {
  employeeName: string;
  locationDetails?: IClockInOutResponse['location_id'];
  companyDetails?: IClockInOutResponse['company_id'];
  employeeDetails?: IClockInOutResponse['employee_id'];
  shiftDetails?: { _id: string };
};
