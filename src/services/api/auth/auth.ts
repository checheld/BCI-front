import { MpInstances } from '../RequestAxios/RequestAxiosPublic';
import { type AuthResponse } from './auth.types';

const signupUrl = '/signup';
const loginUrl = '/login';

/* eslint-disable @typescript-eslint/naming-convention */
export const login = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  const sanitizedEmail = parseCredential(email);

  const { data } = await MpInstances.buffedInstances.crm.post<AuthResponse>(loginUrl, {
    email: sanitizedEmail,
    password,
  });

  return data;
};

export const signup = async ({
  email,
  password,
  username,
}: {
  email: string;
  password: string;
  username: string;
}) => {
  const sanitizedEmail = parseCredential(email);
  const sanitizedUsername = parseCredential(username);

  const { data } = await MpInstances.buffedInstances.crm.post<unknown>(signupUrl, {
    email: sanitizedEmail,
    username: sanitizedUsername,
    password,
    company_id: '67d61480916f6f81cd61f75e',
  });

  return data;
};
/* eslint-enable @typescript-eslint/naming-convention */
