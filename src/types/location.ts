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
    __v: number;
  };
  country: string;
  createdAt: string;
  lat: string;
  lng: string;
  name: string;
  shifts: ShiftData[];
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

export type Location = {
  id: string;
  name: string;
};

export type Shift = {
  id: string;
  startTime: string;
  endTime: string;
  label?: string; // Optional label for the shift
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
