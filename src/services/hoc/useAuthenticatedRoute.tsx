import * as React from 'react';
import { CircularProgress } from '@mui/material';
import isBefore from 'date-fns/isBefore';
import Router from 'next/router';
import MPStorage from '@/services/LocalStorage';

const AuthenticatedRoute = (
  Component,
  options: { pathAfterFailure?: string } = {},
) => {
  class AuthenticatedRoute extends React.PureComponent {
    state = {
      loading: true,
    };

    async componentDidMount() {
      const { token, tokenExpiresAt } = MPStorage.requestCacheAuthenticate();
      const isTokenExpired = isBefore(new Date(tokenExpiresAt), new Date()) ?? true;
      if (Boolean(token) && !isTokenExpired) {
        this.setState({ loading: false });
      } else {
        Router.replace(options.pathAfterFailure ?? '/login');
      }
    }

    render() {
      const { loading } = this.state;

      if (loading) {
        return <CircularProgress />;
      }

      return <Component {...this.props} />;
    }
  }

  return AuthenticatedRoute;
};

export default AuthenticatedRoute;
