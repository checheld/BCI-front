import * as React from 'react';
// import { useRouter } from 'next/router';
// import MPStorage from '@/services/LocalStorage';

const useAuth = () => {
  const [isLoading, setIsLoading] = React.useState(false);
  // const router = useRouter();

  // React.useEffect(() => {
  //   const token = MPStorage.requestCacheAuthenticate();

  //   if (token.token) {
  //     setIsLoading(false); // user is authenticated, don't reload.
  //   } else {
  //     router.replace('/login');
  //   }
  // }, [router]);

  return { isLoading };
};

export default useAuth;
