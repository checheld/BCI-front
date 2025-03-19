import * as auth from '../auth/auth';
import * as company from '../company/company';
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
  },
};

export default admin;
