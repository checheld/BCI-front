import * as React from 'react';
import { isBefore } from 'date-fns';
import Router from 'next/router';
import MPStorage from '@/services/LocalStorage';

const withBeforeAuth = Component => {
  const WrappedComponent = props => {
    const { token, tokenExpiresAt } = MPStorage.requestCacheAuthenticate();

    const isTokenExpired
      = isBefore(new Date(tokenExpiresAt), new Date()) ?? true;

    if (Boolean(token) && !isTokenExpired) {
      Router.replace('/employees');
    }

    return <Component {...props} />;
  };

  return WrappedComponent;
};

export default withBeforeAuth;
