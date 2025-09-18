import { MpInstances } from '../RequestAxios/RequestAxiosPublic';
import { type IcompanyDetails } from '../company/company.types';
import { type AuthResponse } from './auth.types';
import { parseCredential } from '@/services/utils/sanitizeCredentials';

const signupUrl = '/signup';
const loginUrl = '/login';
const resendOtpUrl = '/resend-otp';

export const login = async ({
  otp,
}: {
  otp: string;
}) => {
  const { data } = await MpInstances.buffedInstances.crm.post<AuthResponse>(loginUrl, {
    otp,
  });

  return data;
};

export const resendOtp = async ({
  phoneNumber,
}: {
  phoneNumber: string;
}) => {
  const { data } = await MpInstances.buffedInstances.crm.post<AuthResponse>(resendOtpUrl, {
    phoneNumber,
  });

  return data;
};

export const signup = async ({
  name,
  description,
  timezone,
  phoneNumber,
  email,
}: {
  name: string;
  description: string;
  timezone: string;
  phoneNumber: string;
  email: string;
}) => {
  // const sanitizedEmail = parseCredential(email);
  // const sanitizedUsername = parseCredential(username);

  const { data } = await MpInstances.buffedInstances.crm.post<unknown>(signupUrl, {
    name,
    description,
    timezone,
    phoneNumber,
    email,
  });

  return data;
};

