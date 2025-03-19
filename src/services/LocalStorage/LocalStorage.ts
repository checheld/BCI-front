import { addSeconds } from 'date-fns';
import store from 'store';

export type RequestCacheAuthenticate = {
  token: string;
  refreshToken: string;
  tokenExpiresAt: string;
  tokenType: string;
  idToken: string;
};

const requestCacheAuthenticate = (): RequestCacheAuthenticate => {
  const token = store.get('mp.token') as string;
  const refreshToken = store.get('mp.refreshToken') as string;
  const tokenExpiresAt = store.get('mp.tokenExpiresAt') as string;
  const tokenType = store.get('mp.tokenType') as string;
  const idToken = store.get('mp.idToken') as string;

  return {
    token,
    refreshToken,
    tokenExpiresAt,
    tokenType,
    idToken,
  };
};

const saveCacheAuthenticate = ({
  token,
  // tokenExpiresAt,
  // idToken,
  // refreshToken,
  // tokenType,
}: {
  token: string;
}) => {
  store.set('mp.token', token);
  // store.set(
  //   'mp.tokenExpiresAt',
  //   addSeconds(new Date(), Number.parseInt(tokenExpiresAt as string, 10)),
  // );
  // store.set('mp.idToken', idToken);
  // store.set('mp.refreshToken', refreshToken);
  // store.set('mp.tokenType', tokenType);
};

const clearCacheAuthenticate = () => {
  store.remove('mp.token');
  // store.remove('mp.tokenExpiresAt');
  // store.remove('mp.idToken');
  // store.remove('mp.refreshToken');
  // store.remove('mp.tokenType');
};

const saveToLocalStorage = (key: string, value: string) => {
  if (!value.includes('/auth/')) {
    store.set(`mp.${key}`, value);
  }
};

const getFromLocalStorage = (key: string) => store.get(`mp.${key}`) as string;

const clearItemLocalStorage = (key: string) => {
  store.remove(`mp.${key}`);
};

const clearLocalStorage = () => {
  store.clearAll();
};

const localStorageOptions = {
  requestCacheAuthenticate,
  saveCacheAuthenticate,
  clearCacheAuthenticate,
  saveToLocalStorage,
  getFromLocalStorage,
  clearItemLocalStorage,
  clearLocalStorage,
};

export default localStorageOptions;
