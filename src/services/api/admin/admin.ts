import * as auth from '../auth/auth';
import * as company from '../company/company';
import * as employee from '../employee/employee';
import * as user from '../user/user';

const admin = {
  auth: {
    post: {
      signup: auth.signup,
      login: auth.login,
    },
  },
  user: {
    get: user.getUser,
  },
  company: {
    get: company.getCompany,
    post: {
      create: company.createCompany,
    },
  },
  employee: {
    get: employee.getEmployees,
    post: {
      create: employee.createEmployee,
    },
    put: {
      update: employee.updateEmployee,
    },
    delete: employee.deleteEmployee,
  },
};

export default admin;
