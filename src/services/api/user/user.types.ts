export type Iuser = {
  name: string;
  email: string;
  companyId: string;
  role: string;
};

export type GetUserResponse = {
  email: string;
  username: string;
  company_id: string;
  role: string;
};
