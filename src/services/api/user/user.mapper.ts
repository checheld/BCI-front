import { type GetUserResponse, type Iuser } from './user.types';

export const unpackUserResponse = (data: GetUserResponse): Iuser => {
  const user = {
    name: data.username,
    email: data.email,
    companyId: data.company_id,
    role: data.role,
    whatsappPhone: data.whatsapp_phone,
  };

  return user;
};
