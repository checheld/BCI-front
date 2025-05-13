export type LocationShift = {
  _id: string;
  address: string;
  city: string;
  companyId: {
    _id: string;
    name: string;
    description: string;
    timezone: string;
    created_at: string;
  };
  country: string;
  createdAt: string;
  lat: string;
  lng: string;
  name: string;
  shifts: ShiftData[];
};

export type ClockInOutData = {
  _id: string;
  timestamp: string;
  time?: string; // Added time property
  phone_number: string;
  lat: string;
  lng: string;
  selfie_url?: string;
  in_out_type: 'In' | 'Out';
  task?: string;
  location_id: string;
  shift_id: string;
  created_at: string;
  created_on: number;
  origin: 'WSP' | 'Manual';
  company_id: string;
  employee_id: string;
  differenceMinutes?: number;
  updated_at: string;
};

export type InOutRegister = {
  clock_in?: ClockInOutData;
  clock_out?: ClockInOutData;
};

export type AssignedShift = {
  id?: string;
  assignmentId: string;
  staffId: string;
  date: string;
  startTime: string;
  endTime: string;
  name: string;
  employeeId: string;
  employeeName: string;
  employeePicture: string;
  phoneNumber: string;
  locationId?: string;
  clockIn?: ClockInOutData;
  clockOut?: ClockInOutData;
  weeklyHoursAccumulated?: number;
};

export type Location = {
  id: string;
  name: string;
};

export type Shift = {
  id: string;
  startTime: string;
  endTime: string;
  label?: string;
};

// Data structure to hold shifts organized by staff and date
export type ScheduleData = Record<string, Record<string, AssignedShift[]>>;

export type DayInfo = {
  day: string;
  date: string;
  formattedDate: string;
};

export type EmployeeInfo = {
  _id: string;
  first_name: string;
  last_name: string;
  picture: string;
  phone_number: string;
  company_id: string;
  created_at: string;
};

export type LocationInfo = {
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

export type CompanyInfo = {
  _id: string;
  name: string;
  description: string;
  timezone: string;
  created_at: string;
};

export type ShiftData = {
  id: string;
  name: string;
  employeeId: EmployeeInfo;
  locationId: LocationInfo;
  date: string;
  startTime: string;
  endTime: string;
  companyId: CompanyInfo;
  createdAt: string;
  updatedAt: string;
  inoutRegister: InOutRegister[];
};

export type ShiftDataArray = ShiftData[];

export type DragSource = {
  index: number;
  droppableId: string;
};

export type DragDestination = {
  droppableId: string;
  index: number;
};

export type DropResult = {
  draggableId: string;
  type: string;
  source: DragSource;
  reason: 'DROP' | 'CANCEL';
  mode: 'FLUID' | 'SNAP';
  destination: DragDestination | undefined;
  combine: undefined | {
    draggableId: string;
    placement: 'before' | 'after';
  };
};
