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
  shifts: any[];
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
