import * as React from 'react';
import { useRouter } from 'next/router';
import AuthenticatedRoute from '@/services/hoc/useAuthenticatedRoute';

const Home = () => {
  const router = useRouter();

  React.useEffect(() => {
    router.push('/employees');
  }, []);

  return <></>;
};

export default AuthenticatedRoute(Home);
