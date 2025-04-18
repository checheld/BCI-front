import React from 'react';
import { DragDropContext } from 'react-beautiful-dnd';
import { format, parseISO } from 'date-fns';
import LocationRow from './LocationRow';
import * as styled from './ShiftSchedulerStyles';
import {
  type Location, type AssignedShift, type ScheduleData, type DayInfo, type ShiftData,
  type LocationShift, type DropResult,
} from '@/types/location';
import api from '@/services/api/admin';
import getCurrentWeekFormatted from '@/utils/generateWeek';

type ShiftSchedulerProps = {
  locations: LocationShift[];
  onOpenShiftModal: (locationId: string, date: string) => void;
};

const ShiftScheduler: React.FC<ShiftSchedulerProps> = ({ locations, onOpenShiftModal }) => {
  const [locationList, setLocationList] = React.useState<Location[]>([]);
  const [schedule, setSchedule] = React.useState<ScheduleData>({});
  const [weekDays, setWeekDays] = React.useState<DayInfo[]>([]);

  React.useEffect(() => {
    const mappedLocations: Location[] = locations.map(location => ({
      id: location._id,
      name: location.name,
    }));
    setLocationList(mappedLocations);

    const initialSchedule: ScheduleData = {};
    for (const location of locations) {
      if (location.shifts && location.shifts.length > 0) {
        initialSchedule[location._id] = {};
        for (const shift of location.shifts) {
          console.log({ shift });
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
          };
          if (!initialSchedule[location._id][formattedDate]) {
            initialSchedule[location._id][formattedDate] = [];
          }

          initialSchedule[location._id][formattedDate].push(assignedShift);
        }
      }
    }

    setSchedule(initialSchedule);
    setWeekDays(getCurrentWeekFormatted());
  }, [locations]);

  const onDragEnd = async (result: DropResult) => {
    const { source, destination, draggableId } = result;

    console.log({ result });

    if (!destination) {
      return;
    }

    if (
      destination.droppableId === source.droppableId
      && destination.index === source.index
    ) {
      return;
    }

    const [sourceLocationId, sourceDate]: [string, string] = source.droppableId.split('@') as [string, string];
    const [destLocationId, destDate]: [string, string] = destination.droppableId.split('@') as [string, string];
    const assignmentId: string = draggableId;

    setSchedule(prevSchedule => {
      // Create a deep copy to avoid direct state mutation
      const newSchedule = JSON.parse(JSON.stringify(prevSchedule)) as ScheduleData;

      let movingShift: AssignedShift | undefined;
      if (newSchedule[sourceLocationId]?.[sourceDate]) {
        const sourceShifts = newSchedule[sourceLocationId][sourceDate];
        const shiftIndex = sourceShifts.findIndex(shift => shift.assignmentId === assignmentId);
        if (shiftIndex > -1) {
          [movingShift] = sourceShifts.splice(shiftIndex, 1);
        }
      }

      if (!movingShift) {
        console.error('Could not find the shift to move!');
        return prevSchedule;
      }

      movingShift.staffId = destLocationId;
      movingShift.date = destDate;

      newSchedule[destLocationId] ||= {};

      if (!newSchedule[destLocationId][destDate]) {
        newSchedule[destLocationId][destDate] = [];
      }

      newSchedule[destLocationId][destDate].splice(destination.index, 0, movingShift);

      console.log('Updated Schedule:', newSchedule);
      return newSchedule;
    });

    try {
      const parsedDestDate = parseISO(destDate);
      const formattedDestDateForApi = format(parsedDestDate, 'yyyy-MM-dd');

      await api.shift.put.update({
        id: assignmentId,
        locationId: destLocationId,
        date: formattedDestDateForApi,
      });
      console.log(`Shift ${assignmentId} updated successfully on the backend.`);
    } catch (error: any) {
      console.error('Failed to update shift on the backend:', error);
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <styled.SchedulerContainer>
        <styled.ScheduleWrapper>
          <styled.HeaderRow>
            <styled.HeaderCell>Location</styled.HeaderCell>
            {weekDays.map(day => (
              <styled.DayHeaderCell key={day.formattedDate}>
                <div>{day.day}</div>
                <div>{day.date}</div>
              </styled.DayHeaderCell>
            ))}
          </styled.HeaderRow>
          {locationList.map(location => (
            <LocationRow
              key={location.id}
              location={location}
              days={weekDays}
              shifts={schedule[location.id] || {}}
              onOpenShiftModal={onOpenShiftModal} // Pass the open modal function
            />
          ))}
        </styled.ScheduleWrapper>
      </styled.SchedulerContainer>

    </DragDropContext>
  );
};

export default ShiftScheduler;
