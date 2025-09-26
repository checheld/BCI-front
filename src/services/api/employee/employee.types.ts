export type Iemployee = {
  id: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  companyId: string;
  acceptedTos: boolean;
  inviteSent: boolean;
  picture: string | null | undefined;
};

export type IemployeeResponse = {
  _id: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  company_id: string;
  accepted_tos: boolean;
  invite_sent: boolean;
};

export type TNewEmployees = {
  created: number;
  createdEmployees: IemployeeResponse[];
  skipped: number;
};
