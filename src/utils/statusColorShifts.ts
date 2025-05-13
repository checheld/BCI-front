
import { differenceInMinutes } from 'date-fns';
import { type AssignedShift } from '@/types/shift';
import { timeStringToDate } from '@/utils/timeStringToDate';

type ShiftBasicStatusKey = 'clockin' | 'clockout' | 'total-day' | 'total-week' | 'late';

export function getShiftBasicStatusColor(key: ShiftBasicStatusKey, shift: AssignedShift): string {
  switch (key) {
    case 'clockin': {
      if (shift?.clockIn?.differenceMinutes === undefined) {
        return '#9e9e9e';
      }

      return shift.clockIn.differenceMinutes > 10
        ? '#b71c1c'
        : '#1b5e20';
    }

    case 'clockout': {
      if (shift?.clockOut?.differenceMinutes === undefined) {
        return '#9e9e9e';
      }

      return shift.clockOut.differenceMinutes < -10
        ? '#b71c1c'
        : '#1b5e20';
    }

    case 'late': {
      return '#b71c1c';
    }

    case 'total-day': {
      const startTimeDate = timeStringToDate(shift.startTime);
      const endTimeDate = timeStringToDate(shift.endTime);
      const totalMinutes = differenceInMinutes(endTimeDate, startTimeDate);
      const hours = Math.floor(totalMinutes / 60);

      if (hours > 8) {
        return '#b71c1c';
      }

      return '#1b5e20';
    }

    case 'total-week': {
      const weeklyHoursAccumulated = shift.weeklyHoursAccumulated ? shift.weeklyHoursAccumulated / 60 : 0;

      if (weeklyHoursAccumulated > 40) {
        return '#b71c1c';
      }

      return '#1b5e20';
    }

    default: {
      return '#9e9e9e';
    }
  }
}
