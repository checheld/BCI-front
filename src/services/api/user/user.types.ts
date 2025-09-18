export type Iuser = {
  name: string;
  email: string;
  companyId: string;
  whatsappPhone: string;
  role: string;
};

export type GetUserResponse = {
  email: string;
  username: string;
  company_id: string;
  whatsapp_phone: string;
  role: string;
};
