import { MpInstances } from '../RequestAxios/RequestAxiosPublic';
import { type IcompanyDetails } from '../company/company.types';
import { type AuthResponse } from './auth.types';
import { parseCredential } from '@/services/utils/sanitizeCredentials';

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
  company,
}: {
  email: string;
  password: string;
  username: string;
  company: IcompanyDetails;
}) => {
  const sanitizedEmail = parseCredential(email);
  const sanitizedUsername = parseCredential(username);

  const { data } = await MpInstances.buffedInstances.crm.post<unknown>(signupUrl, {
    email: sanitizedEmail,
    username: sanitizedUsername,
    password,
    company,
  });

  return data;
};
/* eslint-enable @typescript-eslint/naming-convention */
