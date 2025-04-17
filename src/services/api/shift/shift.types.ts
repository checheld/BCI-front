export type IshiftResponse = {
  _id: string;
  name: string;
  employee_id: string;
  location_id: string;
  date: Date;
  start_time: Date;
  end_time: Date;
  company_id: string;
  created_at: Date;
  updated_at: Date;
};

export type Ishift = {
  id: string;
  name: string;
  employeeId: string;
  locationId: string;
  date: Date;
  startTime: Date;
  endTime: Date;
  companyId: string;
  createdAt: Date;
  updatedAt: Date;
};

export type ILocationResponse = Record<string, {
  locationDetails: ILocationDetails;
  shifts: any[]; // Asumiendo que 'shifts' es un array, su tipo podría ser más específico si se conociera
}>;

export type ILocationDetails = {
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
    __v: number;
  };
  created_at: string;
  shifts: any[];
};

// Podrías también crear una interfaz para la información de la compañía si la reutilizas
export type ICompanyInfo = {
  _id: string;
  name: string;
  description: string;
  timezone: string;
  created_at: string;
  __v: number;
};

// Y actualizar ILocationDetails para usar ICompanyInfo
export type ILocationDetails = {
  _id: string;
  name: string;
  lat: string;
  lng: string;
  address: string;
  city: string;
  country: string;
  company_id: ICompanyInfo;
  created_at: string;
  __v: number;
};
