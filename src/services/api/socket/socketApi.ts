import { unpackLocationsResponse } from '@/services/api/shift/shift.mapper';
import { useScheduleStore } from '@/services/store/zustand/scheduleStore';
import { AssignedShift } from '@/types/shift';
import { format, parseISO } from 'date-fns';
import { toast } from 'react-toastify';
import { io, Socket } from 'socket.io-client';
const baseUrl = 'https://api.betterclockin.com/';

class SocketApi {
  static socket: Socket | null = null;

  static createConnection() {
    if (this.socket) {
      console.log('WS already connected to:', this.socket.id);
      return;
    }

    this.socket = io(baseUrl, {
      transports: ['polling', 'websocket'],
    });

    this.socket.on('connect', () => {
      console.log('WS connected:', this.socket?.id);
    });

    this.socket.on('disconnect', () => {
      console.log('WS disconnected');
    });

    this.socket.on('shiftUpdated', (data) => {
      if (data) {
        toast.success(
          `Shift updated: ${data.name} ${data.employee_id.first_name + ' ' + data.employee_id.last_name[0] + '.'} changed Status`
        );
        const formattedShift = mappedShiftToAssignedShift(data);
        useScheduleStore.getState().updateShift(formattedShift);
      } else {
        toast.error('Please refresh page');
      }
    });

    this.socket.on('shiftCreated', (data) => {
      toast.success(`Shift created: ${data.name}`);
    });
    this.socket.on('getWeeklyLocationShiftMatrix', (data) => {
      console.log('MATRIX: ', JSON.parse(JSON.stringify(data)));
      if (data) {
        useScheduleStore
          .getState()
          .setInitialScheduleFromLocations(unpackLocationsResponse(data));
      }
    });
  }

  static disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }
}

export default SocketApi;

function mappedShiftToAssignedShift(data: any): AssignedShift {
  return {
    assignmentId: data._id,
    staffId: data.location_id._id,
    locationId: data.location_id._id,
    date: format(parseISO(data.date), 'yyyy-MM-dd'),
    startTime: data.start_time,
    endTime: data.end_time,
    name: data.name,
    employeeId: data.employee_id?._id ?? '',
    employeeName:
      `${data.employee_id?.first_name ?? ''} ${data.employee_id?.last_name ?? ''}`.trim(),
    employeePicture: data.employee_id?.picture ?? '',
    phoneNumber: data.employee_id.phone_number ?? '',
    clockIn: undefined,
    clockOut: undefined,
    weeklyHoursAccumulated: undefined,
  };
}
