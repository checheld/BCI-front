import { type AxiosError, type AxiosRequestConfig } from 'axios';
import Router from 'next/router';
import mpStorage from '@/services/LocalStorage';

export const beforeRequestHandler = (config: AxiosRequestConfig) => config;

export const requestErrorHandler = async (error: AxiosError | any) => {
  if (error.response && error.response.status === 401) {
    mpStorage.clearCacheAuthenticate();
    Router.replace('/login');
  }

  throw error instanceof Error ? error : new Error(String(error));
};
