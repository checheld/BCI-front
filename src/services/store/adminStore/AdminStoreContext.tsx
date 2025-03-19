import * as React from 'react';
import { type Iuser } from '@/services/api/user/user.types';
import { type Icompany } from '@/services/api/company/company.types';

type AdminStoreContextProps = {
  user: Iuser | undefined;
  setUser: (user: Iuser | undefined) => void;
  company: Icompany | undefined;
  setCompany: (company: Icompany) => void;
  otherData: string;
  setOtherData: (data: string) => void;
  initPageLoad: boolean;
  setInitPageLoad: (initPageLoad: boolean) => void;
};
const AdminStoreContext = React.createContext<
AdminStoreContextProps | undefined
>(undefined);

const AdminStoreProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = React.useState<Iuser | undefined>(undefined);
  const [company, setCompany] = React.useState<Icompany>();
  const [otherData, setOtherData] = React.useState<string>('');
  const [initPageLoad, setInitPageLoad] = React.useState<boolean>(true);

  return (
    <AdminStoreContext.Provider
      value={{
        otherData,
        setOtherData,
        initPageLoad,
        setInitPageLoad,
        company,
        setCompany,
        user,
        setUser,
      }}
    >
      {children}
    </AdminStoreContext.Provider>
  );
};

const useAdminStore = () => {
  const context = React.useContext(AdminStoreContext);
  if (!context) {
    throw new Error('useAdminStore must be used within an AdminStoreProvider');
  }

  return context;
};

export { AdminStoreProvider, useAdminStore };
