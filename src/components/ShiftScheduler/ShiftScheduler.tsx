
import React, { useState, useEffect } from 'react';
import { DragDropContext, DropResult } from 'react-beautiful-dnd';
import LocationRow from './LocationRow';
import { Location, AssignedShift, ScheduleData, DayInfo } from './types';
import getCurrentWeekFormatted from '@/utils/generateWeek';
import { LocationShift } from '@/types/location';
import * as styled from './ShiftSchedulerStyles';

import { format, parseISO } from 'date-fns';
interface ShiftSchedulerProps {
  locations: LocationShift[];
  onOpenShiftModal: (locationId: string, date: string) => void;
}

const ShiftScheduler: React.FC<ShiftSchedulerProps> = ({ locations, onOpenShiftModal }) => {
  const [locationList, setLocationList] = useState<Location[]>([]);
  const [schedule, setSchedule] = useState<ScheduleData>({});
  const [weekDays, setWeekDays] = useState<DayInfo[]>([]);

  useEffect(() => {
    const mappedLocations: Location[] = locations.map(location => ({
      id: location._id,
      name: location.name,
    }));
    setLocationList(mappedLocations);

    const initialSchedule: ScheduleData = {};
    locations.forEach(location => {
      if (location.shifts && location.shifts.length > 0) {
        initialSchedule[location._id] = {};
        location.shifts.forEach(shift => {
          const formattedDate = format(parseISO(shift.date), 'yyyy-MM-dd');
          const assignedShift: AssignedShift = {
            assignmentId: shift._id,
            staffId: location._id,
            date: shift.date,
            startTime: shift.start_time,
            endTime: shift.end_time,
            name: shift.name,
            employeeId: shift.employee_id?._id,
            employeeName: `${shift.employee_id?.first_name} ${shift.employee_id?.last_name}`,
            // ... otras propiedades que necesites
          };
          if (!initialSchedule[location._id][formattedDate]) {
            initialSchedule[location._id][formattedDate] = [];
          }
          initialSchedule[location._id][formattedDate].push(assignedShift);
        });
      }
    });
    setSchedule(initialSchedule);
    setWeekDays(getCurrentWeekFormatted());
  }, [locations]);

  const onDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;

    console.log('Drag result:', result);

    if (!destination) {
      return;
    }
  
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const [sourceLocationId, sourceDate] = source.droppableId.split('@');
    const [destLocationId, destDate] = destination.droppableId.split('@');
    const assignmentId = draggableId;

    console.log({
      sourceLocationId, sourceDate
    })

    setSchedule((prevSchedule) => {
      const newSchedule = JSON.parse(JSON.stringify(prevSchedule));

      console.log({
        a: newSchedule[sourceLocationId],
        b: newSchedule[sourceLocationId][sourceDate],
        c:sourceDate
      })

      let movingShift: AssignedShift | undefined;
      if (newSchedule[sourceLocationId] && newSchedule[sourceLocationId][sourceDate]) {
        const sourceShifts = newSchedule[sourceLocationId][sourceDate];
        const shiftIndex = sourceShifts.findIndex(shift => shift.assignmentId === assignmentId);
        if (shiftIndex > -1) {
        
          [movingShift] = sourceShifts.splice(shiftIndex, 1);
        }
      }

      if (!movingShift) {
        console.error("Could not find the shift to move!");
        return prevSchedule;
      }
    
      movingShift.staffId = destLocationId;
      movingShift.date = destDate;
    
      if (!newSchedule[destLocationId]) {
        newSchedule[destLocationId] = {};
      }

      if (!newSchedule[destLocationId][destDate]) {
        newSchedule[destLocationId][destDate] = [];
      }

      newSchedule[destLocationId][destDate].splice(destination.index, 0, movingShift);
    
      console.log('Updated Schedule:', newSchedule);

      return newSchedule;
    });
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
          {locationList.map((location) => (
            <LocationRow
              key={location.id}
              location={location}
              days={weekDays}
              shifts={schedule[location.id] || {}}
              onOpenShiftModal={onOpenShiftModal} // Pass the open modal function
            />
          ))}
        </styled.ScheduleWrapper>
        {/* TODO: Add a draggable pool of available shift templates */}
        {/*
        <styled.AvailableShiftsContainer>
          <h3>Available Shifts (Drag to Schedule)</h3>
        
        </styled.AvailableShiftsContainer>
        */}
      </styled.SchedulerContainer>
      
    </DragDropContext>
  );
};

export default ShiftScheduler;