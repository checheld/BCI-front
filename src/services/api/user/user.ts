import { MpInstances } from '../RequestAxios/RequestAxiosPublic';
import { unpackUserResponse } from './user.mapper';
import { type GetUserResponse } from './user.types';

const userUrl = '/account';

export const getUser = async () => {
  const { data } = await MpInstances.buffedInstances.crm.get<GetUserResponse>(userUrl);

  return unpackUserResponse(data);
};
