import * as React from 'react';
import { DragDropContext } from 'react-beautiful-dnd';
import {
  format, parseISO, differenceInMinutes, addDays,
} from 'date-fns';
import LocationRow from './LocationRow/LocationRow';
import * as styled from './ShiftSchedulerStyles';
import {
  type AssignedShift, type ScheduleData, type DayInfo,
  type LocationShift, type DropResult, type ClockInOutData,
  type InOutRegister,
} from '@/types/shift';
import api from '@/services/api/admin';
import getCurrentWeekFormatted from '@/utils/generateWeek';
import { timeStringToDate } from '@/utils/timeStringToDate';

type ShiftSchedulerProps = {
  locations: LocationShift[];
  onOpenShiftModal: (locationId: string, date: string, day: string) => void;
  onDelete: (assignmentId: string) => void;
  onEditShift: (shift: AssignedShift) => void;
};

const ShiftScheduler: React.FC<ShiftSchedulerProps> = React.memo(({ locations, onOpenShiftModal, onDelete, onEditShift }) => {
  const [currentDate, setCurrentDate] = React.useState(new Date());
  const [schedule, setSchedule] = React.useState<ScheduleData>({});
  const [weekDays, setWeekDays] = React.useState<DayInfo[]>([]);

  const mappedLocations = React.useMemo(() => {
    return locations.map(location => ({
      id: location._id,
      name: location.name,
    }));
  }, [locations]);

  // Memoized map to quickly look up clock-in/out data by employee ID and date
  const employeeClockDataMap = React.useMemo(() => {
    const clockData: Record<string, Record<string, { clockIn?: ClockInOutData; clockOut?: ClockInOutData }>> = {}; // employeeId (string) -> date (yyyy-MM-dd) -> clockData

    for (const location of locations) {
      if (location.shifts && location.shifts.length > 0) {
        for (const shift of location.shifts) {
          if (shift.employeeId?._id && shift.inoutRegister && shift.inoutRegister.length > 0) {
            const employeeIdString = shift.employeeId._id;
            const inOutRegister = shift.inoutRegister[0];
            const formattedDate: string = format(parseISO(shift.date), 'yyyy-MM-dd');

            clockData[employeeIdString] ||= {};

            clockData[employeeIdString][formattedDate] = {
              clockIn: inOutRegister.clock_in,
              clockOut: inOutRegister.clock_out,
            };
          }
        }
      }
    }

    return clockData;
  }, [locations]); // Recreate when the initial locations prop changes

  const weeklyHoursAccumulated = React.useMemo(() => {
    const totals: Record<string, number> = {}; // employeeId -> totalMinutes

    for (const locationId in schedule) {
      if (Object.hasOwn(schedule, locationId)) {
        const datesSchedule = schedule[locationId];
        for (const date in datesSchedule) {
          if (Object.hasOwn(datesSchedule, date)) {
            const shiftsForDay = datesSchedule[date];
            for (const shift of shiftsForDay) {
              if (shift.employeeId) {
                try {
                  const startTime = timeStringToDate(shift.startTime);
                  const endTime = timeStringToDate(shift.endTime);
                  const duration = differenceInMinutes(endTime, startTime);
                  totals[shift.employeeId] = (totals[shift.employeeId] || 0) + duration;
                } catch { /* Handle potential date parsing errors silently */ }
              }
            }
          }
        }
      }
    }

    return totals;
  }, [schedule]);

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

    setSchedule(initialSchedule);
    setWeekDays(getCurrentWeekFormatted());
  }, [locations]);

  React.useEffect(() => {
    setWeekDays(getCurrentWeekFormatted(currentDate));
  }, [locations, currentDate]);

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
        const oldDate = movingShift.date;
        movingShift.staffId = destLocationId;
        movingShift.date = destDate;

        movingShift.clockIn = undefined;
        movingShift.clockOut = undefined;

        if (movingShift.employeeId) {
          const employeeClockDataForDestDate = employeeClockDataMap?.[movingShift.employeeId]?.[destDate];
          if (employeeClockDataForDestDate) {
            movingShift.clockIn = employeeClockDataForDestDate.clockIn;
            movingShift.clockOut = employeeClockDataForDestDate.clockOut;
            console.log(`Shift ${draggableId} moved. Found and attached clock data for employee ${movingShift.employeeId} from ${oldDate}  on ${destDate}.`);
          }
        }

        newSchedule[destLocationId] ||= {};
        newSchedule[destLocationId][destDate] ||= [];
        newSchedule[destLocationId][destDate].splice(destination.index, 0, movingShift);
        console.log({ movingShift });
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

  return (
    <>
      <styled.WeekNavigation>
        <button onClick={() => {
          setCurrentDate(prev => addDays(prev, -7));
        }}>Previous</button>
        <styled.WeekLabel>{`Week of ${format(currentDate, 'MMMM d, yyyy')}`}</styled.WeekLabel>
        <button onClick={() => {
          setCurrentDate(prev => addDays(prev, 7));
        }}>Next</button>
      </styled.WeekNavigation>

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
    </>
  );
});

export default ShiftScheduler;
