import * as React from 'react';
import { CircularProgress } from '@mui/material';
import api from '@/services/api/admin';
import { MpInstances } from '@/services/api/RequestAxios/RequestAxiosPublic';
import useAuth from '@/services/hooks/useAuth';
import MPStorage from '@/services/LocalStorage';
import { useAdminStore } from '@/services/store/adminStore/AdminStoreContext';

const PrivateViews = ({ children }: { children: any }) => {
  const { isLoading } = useAuth();
  const [loadingData, setLoadingData] = React.useState(true);
  const {
    initPageLoad,
    setInitPageLoad,
    setCompany,
    setUser,
    // adminNotification,
  } = useAdminStore();
  const [fetchingUser, setFetchingUser] = React.useState(false);

  const addAuthToApiInstance = () => {
    const { token } = MPStorage.requestCacheAuthenticate();
    MpInstances.setAuthorizationToken(token);
  };

  const getUserData = async () => {
    setFetchingUser(true);
    addAuthToApiInstance();
    try {
      const result = await api.user.get();

      setUser(result);
      getCompanyData(result.companyId);
      setInitPageLoad(false);
    } catch (error) {
      console.log(error);
    } finally {
      setFetchingUser(false);
    }
  };

  const getCompanyData = async (id: string) => {
    try {
      const result = await api.company.get(id);

      setCompany(result);
    } catch (error) {
      console.log(error);
      // adminNotification.add({
      //   type: 'ERROR',
      //   message: error,
      // });
    } finally {
      setLoadingData(false);
    }
  };

  React.useEffect(() => {
    if (initPageLoad) {
      getUserData();
    }
  }, [initPageLoad]);

  if (isLoading || loadingData || fetchingUser) {
    return (
      <div style={{ display: 'flex', margin: '0 auto', alignSelf: 'center' }}>
        <CircularProgress />
      </div>
    );
  }

  return <>{children}</>;
};

export default PrivateViews;
