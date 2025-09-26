'use client';
import { AssignedShift, ScheduleData } from '@/types/shift';
import { create } from 'zustand';
import { format, parseISO } from 'date-fns';
import { IlocationDetails } from '@/services/api/shift/shift.types';
interface IScheduleState {
  scheduleData: ScheduleData;
}

type TStateActions = {
  setInitialScheduleFromLocations: (locations: IlocationDetails[]) => void;
  deleteShift: (assignmentId: string) => void;
  addShift: (newShift: AssignedShift) => void;
  updateShift: (updatedShift: AssignedShift) => void;
  moveShift: (params: {
    draggableId: string;
    sourceLocationId: string;
    sourceDate: string;
    destLocationId: string;
    destDate: string;
    destinationIndex: number;
    employeeClockDataMap?: Record<
      string,
      Record<string, { clockIn?: any; clockOut?: any }>
    >;
  }) => void;
};

export const useScheduleStore = create<IScheduleState & TStateActions>()(
  (set) => ({
    scheduleData: {},

    setInitialScheduleFromLocations: (locations) =>
      set(() => {
        const initialSchedule: ScheduleData = {};

        for (const location of locations) {
          if (location.shifts && location.shifts.length > 0) {
            initialSchedule[location._id] = {};

            for (const shift of location.shifts) {
              let clockIn, clockOut;
              if (shift.inoutRegister && shift.inoutRegister.length > 0) {
                const inOutRegister = shift.inoutRegister[0];
                clockIn = inOutRegister.clock_in;
                clockOut = inOutRegister.clock_out;
              }

              const formattedDate: string = format(
                parseISO(shift.date),
                'yyyy-MM-dd'
              );

              const assignedShift: AssignedShift = {
                assignmentId: shift.id,
                staffId: location._id,
                date: formattedDate,
                startTime: shift.startTime,
                endTime: shift.endTime,
                name: shift.name,
                employeeId: shift.employeeId?._id,
                employeeName: `${shift.employeeId?.first_name ?? ''} ${
                  shift.employeeId?.last_name ?? ''
                }`.trim(),
                employeePicture: shift.employeeId?.picture,
                phoneNumber: shift.employeeId?.phone_number,
                clockIn,
                clockOut,
              };

              initialSchedule[location._id][formattedDate] ||= [];
              initialSchedule[location._id][formattedDate].push(assignedShift);
            }
          }
        }

        return { scheduleData: initialSchedule };
      }),

    addShift: (newShift) =>
      set((state) => {
        const newSchedule = structuredClone(state.scheduleData);
        const { staffId, date } = newShift;
        newSchedule[staffId] ||= {};
        newSchedule[staffId][date] ||= [];

        newSchedule[staffId][date].push(newShift);

        return { scheduleData: newSchedule };
      }),

    updateShift: (updatedShift) =>
      set((state) => {
        const newSchedule = structuredClone(state.scheduleData);

        const { staffId, date, assignmentId } = updatedShift;

        if (!newSchedule[staffId]?.[date]) {
          console.error('Location or date not found for update:', {
            staffId,
            date,
          });
          return state;
        }

        const shifts = newSchedule[staffId][date];
        const index = shifts.findIndex(
          (shift) => shift.assignmentId === assignmentId
        );

        if (index === -1) {
          console.error('Shift not found for update:', assignmentId);
          return state;
        }
        shifts[index] = updatedShift;
        return { scheduleData: newSchedule };
      }),

    deleteShift: (assignmentId) =>
      set((state) => {
        const newSchedule = structuredClone(state.scheduleData);

        for (const locationId in newSchedule) {
          for (const date in newSchedule[locationId]) {
            const shifts = newSchedule[locationId][date];
            const shiftIndex = shifts.findIndex(
              (shift) => shift.assignmentId === assignmentId
            );

            if (shiftIndex > -1) {
              shifts.splice(shiftIndex, 1);
              return { scheduleData: newSchedule };
            }
          }
        }
        return state;
      }),

    moveShift: ({
      draggableId,
      sourceLocationId,
      sourceDate,
      destLocationId,
      destDate,
      destinationIndex,
      employeeClockDataMap,
    }) =>
      set((state) => {
        const newSchedule = structuredClone(state.scheduleData);
        let movingShift: AssignedShift | undefined;

        if (newSchedule[sourceLocationId]?.[sourceDate]) {
          const sourceShifts = newSchedule[sourceLocationId][sourceDate];
          const shiftIndex = sourceShifts.findIndex(
            (shift) => shift.assignmentId === draggableId
          );
          if (shiftIndex > -1) {
            [movingShift] = sourceShifts.splice(shiftIndex, 1);
          }
        }

        if (movingShift) {
          const updatedShift = {
            ...movingShift,
            staffId: destLocationId,
            date: destDate,
            clockIn: undefined,
            clockOut: undefined,
          };

          if (updatedShift.employeeId) {
            const employeeClockDataForDestDate =
              employeeClockDataMap?.[updatedShift.employeeId]?.[destDate];
            if (employeeClockDataForDestDate) {
              updatedShift.clockIn = employeeClockDataForDestDate.clockIn;
              updatedShift.clockOut = employeeClockDataForDestDate.clockOut;
            }
          }

          newSchedule[destLocationId] ||= {};
          newSchedule[destLocationId][destDate] ||= [];
          newSchedule[destLocationId][destDate].splice(
            destinationIndex,
            0,
            updatedShift
          );

          return { scheduleData: newSchedule };
        }

        return state;
      }),
  })
);
