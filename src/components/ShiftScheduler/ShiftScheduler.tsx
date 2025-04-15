
import React, { useState, useEffect } from 'react';
import { DragDropContext, DropResult } from 'react-beautiful-dnd';
import LocationRow from './LocationRow';
import { Location, AssignedShift, ScheduleData, DayInfo } from './types';
import getCurrentWeekFormatted from '@/utils/generateWeek';
import * as styled from './ShiftSchedulerStyles';

interface LocationShift {
  address: string;
  city: string;
  company_id: {
    _id: string;
    name: string;
    description: string;
    timezone: string;
    created_at: string;
    __v: number;
  };
  country: string;
  created_at: string;
  lat: string;
  lng: string;
  name: string;
  shifts: any[];
}

interface ShiftSchedulerProps {
  locations: LocationShift[];
}

const ShiftScheduler: React.FC<ShiftSchedulerProps> = ({ locations }) => {
  const [locationList, setLocationList] = useState<Location[]>([]);
  const [schedule, setSchedule] = useState<ScheduleData>({});
  const [weekDays, setWeekDays] = useState<DayInfo[]>([]);

  useEffect(() => {
  
    const mappedLocations: Location[] = locations.map(location => ({
      id: location.company_id._id + '-' + location.name.replace(/\s+/g, '-').toLowerCase(),
      name: location.name,
    
    }));
    setLocationList(mappedLocations);
  
  
    setSchedule({});
    setWeekDays(getCurrentWeekFormatted());
  }, [locations]);

  const onDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;

  
    if (!destination) {
      return;
    }
  
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const [sourceLocationId, sourceDate] = source.droppableId.split('-');
    const [destLocationId, destDate] = destination.droppableId.split('-');
    const assignmentId = draggableId;

    setSchedule((prevSchedule) => {
      const newSchedule = JSON.parse(JSON.stringify(prevSchedule));

    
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
          {/* Header Row */}
          <styled.HeaderRow>
            <styled.HeaderCell>Location</styled.HeaderCell>
            {weekDays.map(day => (
              <styled.DayHeaderCell key={day.formattedDate}>
                <div>{day.day}</div>
                <div>{day.date}</div>
              </styled.DayHeaderCell>
            ))}
          </styled.HeaderRow>

          {/* Location Rows */}
          {locationList.map((location) => (
            <LocationRow
              key={location.id}
              staff={location}
              days={weekDays}
              shifts={schedule[location.id] || {}}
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