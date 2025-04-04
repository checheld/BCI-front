export type IclockListResponse = {
  _id: string;
  company_id: string;
  shift_id: string;
  items: Array<{ label: string }>;
  enabled: boolean;
  header: string;
  body: string;
  footer: string;
  button: string;
  sections: string;
  created_at: string;
  updated_at: string;
};

export type IclockList = {
  id: string;
  companyId: string;
  shiftId: string;
  items: Array<{ label: string }>;
  enabled: boolean;
  header: string;
  body: string;
  footer: string;
  button: string;
  sections: string;
  createdAt: string;
  updatedAt: string;
};
