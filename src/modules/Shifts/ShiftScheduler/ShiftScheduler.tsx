import * as React from 'react';
import { DragDropContext } from 'react-beautiful-dnd';
import { format, parseISO } from 'date-fns';
import LocationRow from './LocationRow/LocationRow';
import * as styled from './ShiftSchedulerStyles';
import {
  type AssignedShift, type ScheduleData, type DayInfo,
  type LocationShift, type DropResult, type ClockInOutData,
  type InOutRegister,
} from '@/types/shift';
import api from '@/services/api/admin';
import getCurrentWeekFormatted from '@/utils/generateWeek';


import { differenceInMinutes } from 'date-fns';
import { timeStringToDate } from '@/utils/timeStringToDate';


type ShiftSchedulerProps = {
  locations: LocationShift[];
  onOpenShiftModal: (locationId: string, date: string, day: string) => void;
  onDelete: (assignmentId: string) => void;
  onEditShift: (shift: AssignedShift) => void;
};

const ShiftScheduler: React.FC<ShiftSchedulerProps> = React.memo(({ locations, onOpenShiftModal, onDelete, onEditShift }) => {
  const [schedule, setSchedule] = React.useState<ScheduleData>({});
  const [weekDays, setWeekDays] = React.useState<DayInfo[]>([]);

  const mappedLocations = React.useMemo(() => {
    return locations.map(location => ({
      id: location._id,
      name: location.name,
    }));
  }, [locations]);


    const weeklyHoursAccumulated = React.useMemo(() => {
      const totals: Record<string, number> = {}; // employeeId -> totalMinutes

      // Iterate through the schedule structure (locations -> dates -> shifts)
      for (const locationId in schedule) {
        if (Object.prototype.hasOwnProperty.call(schedule, locationId)) {
          const datesSchedule = schedule[locationId];
          for (const date in datesSchedule) {
            if (Object.prototype.hasOwnProperty.call(datesSchedule, date)) {
              const shiftsForDay = datesSchedule[date];
              for (const shift of shiftsForDay) {
                if (shift.employeeId) { // Only calculate for assigned shifts
                  try {
                    const startTime = timeStringToDate(shift.startTime);
                    const endTime = timeStringToDate(shift.endTime);
                    const duration = differenceInMinutes(endTime, startTime);
                    console.log({ employeeId: shift.employeeId, duration, startTime, endTime });
                    totals[shift.employeeId] = (totals[shift.employeeId] || 0) + duration;
                  } catch (error) { /* Handle potential date parsing errors silently */ }
                }
              }
            }
          }
        }
      }
      return totals;
    }, [schedule]); // Recalculate when the schedule state changes

  React.useEffect(() => {
    const initialSchedule: ScheduleData = {};
    for (const location of locations) {
      if (location.shifts && location.shifts.length > 0) {
        initialSchedule[location._id] = {};
        for (const shift of location.shifts) {
          let inOutRegister: InOutRegister = {};
          let clockIn: ClockInOutData | undefined;
          let clockOut: ClockInOutData | undefined;

          if (shift.inoutRegister && shift.inoutRegister.length > 0) {
            inOutRegister = shift.inoutRegister[0];
            clockIn = inOutRegister.clock_in;
            clockOut = inOutRegister.clock_out;
          }

          const formattedDate: string = format(parseISO(shift.date), 'yyyy-MM-dd');
          const assignedShift: AssignedShift = {
            assignmentId: shift.id,
            staffId: location._id,
            date: shift.date,
            startTime: shift.startTime,
            endTime: shift.endTime,
            name: shift.name,
            employeeId: shift.employeeId?._id,
            employeeName: `${shift.employeeId?.first_name} ${shift.employeeId?.last_name}`,
            phoneNumber: shift.employeeId?.phone_number,
            clockIn,
            clockOut,
          };

          initialSchedule[location._id][formattedDate] ||= [];
          initialSchedule[location._id][formattedDate].push(assignedShift);
        }
      }
    }

    setSchedule(initialSchedule);
    setWeekDays(getCurrentWeekFormatted());
  }, [locations]);

  const onDragEnd = async (result: DropResult) => {
    const { source, destination, draggableId } = result;

    if (!destination || (destination.droppableId === source.droppableId && destination.index === source.index)) {
      return;
    }

    const [sourceLocationId, sourceDate] = source.droppableId.split('@');
    const [destLocationId, destDate] = destination.droppableId.split('@');

    setSchedule(prevSchedule => {
      const newSchedule = structuredClone(prevSchedule);
      let movingShift: AssignedShift | undefined;

      if (newSchedule[sourceLocationId]?.[sourceDate]) {
        const sourceShifts = newSchedule[sourceLocationId][sourceDate];
        const shiftIndex = sourceShifts.findIndex(shift => shift.assignmentId === draggableId);
        if (shiftIndex > -1) {
          [movingShift] = sourceShifts.splice(shiftIndex, 1);
        }
      }

      if (movingShift) {
        movingShift.staffId = destLocationId;
        movingShift.date = destDate;
        newSchedule[destLocationId] ||= {};
        newSchedule[destLocationId][destDate] ||= [];
        newSchedule[destLocationId][destDate].splice(destination.index, 0, movingShift);
        return newSchedule;
      }

      return prevSchedule;
    });

    try {
      const parsedDestDate = parseISO(destDate);
      const formattedDestDateForApi = format(parsedDestDate, 'yyyy-MM-dd');
      const dayOfWeek = format(parsedDestDate, 'EEE').toUpperCase();
      await api.shift.put.update({
        id: draggableId,
        locationId: destLocationId,
        date: formattedDestDateForApi,
        dayOfWeek,
      });
      console.log(`Shift ${draggableId} updated successfully on the backend.`);
    } catch (error: any) {
      console.error('Failed to update shift on the backend:', error);
    }
  };

  console.log({
    weeklyHoursAccumulated
  })

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <styled.SchedulerContainer>
        <styled.ScheduleWrapper>
          <styled.HeaderRow>
            <styled.HeaderCell>Place</styled.HeaderCell>
            {weekDays.map(day => (
              <styled.DayHeaderCell key={day.formattedDate}>
                <div>{day.day}</div>
                <div>{day.date}</div>
              </styled.DayHeaderCell>
            ))}
          </styled.HeaderRow>
          {mappedLocations.map(location => (
            <LocationRow
              key={location.id}
              location={location}
              days={weekDays}
              shifts={schedule[location.id] || {}}
              weeklyHoursAccumulated={weeklyHoursAccumulated}
              onOpenShiftModal={onOpenShiftModal}
              onDelete={onDelete}
              onEdit={onEditShift}
            />
          ))}
        </styled.ScheduleWrapper>
      </styled.SchedulerContainer>
    </DragDropContext>
  );
});

export default ShiftScheduler;
