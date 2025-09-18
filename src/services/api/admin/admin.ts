import * as clockList from '../clockList/clockList';
import * as place from '../place/place';
import * as auth from '../auth/auth';
import * as company from '../company/company';
import * as employee from '../employee/employee';
import * as user from '../user/user';
import * as shift from '../shift/shift';
import * as clockInOut from '../clockInOut/clockInOut';

const admin = {
  auth: {
    post: {
      signup: auth.signup,
      login: auth.login,
      resendOtp: auth.resendOtp,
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
      bulk: employee.bulkCreateEmployees,
      sendInvite: employee.sendInvite,
    },
    put: {
      update: employee.updateEmployee,
    },
    delete: employee.deleteEmployee,
  },
  place: {
    get: {
      list: place.getPlaces,
      byId: place.getPlaceById,
      byCompany: place.getPlacesByCompany,
    },
    post: {
      create: place.createPlace,
    },
    put: {
      update: place.updatePlace,
    },
    delete: place.deletePlace,
  },
  clockList: {
    get: {
      list: clockList.getClockLists,
      byId: clockList.getClockListById,
      byCompany: clockList.getClockListsByCompany,
    },
    post: {
      create: clockList.createClockList,
    },
    put: {
      update: clockList.updateClockList,
    },
    delete: clockList.deleteClockList,
  },
  shift: {
    get: {
      list: shift.getShifts,
      byId: shift.getShiftById,
      byCompany: shift.getShiftsByCompany,
      weeklyByCompany: shift.getWeeklyShiftMatrixByCompany,
    },
    post: {
      create: shift.createShift,
    },
    put: {
      update: shift.updateShift,
    },
    delete: shift.deleteShift,
  },
  clockInOut: {
    get: {
      list: clockInOut.getClockInOuts,
      filtered: clockInOut.getFilteredClockInOuts,
    },
    post: {
      create: clockInOut.createClockInOut,
    },
    put: {
      update: clockInOut.updateClockInOut,
    },
    delete: clockInOut.deleteClockInOut,
  },
};

export default admin;
