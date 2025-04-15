import React, { useState, useEffect } from 'react';
import { DragDropContext, DropResult } from 'react-beautiful-dnd';
import StaffRow from './StaffRow';
import { Staff, AssignedShift, ScheduleData, DayInfo } from './types';
import { mockStaff, mockInitialSchedule } from './mockData'; // Using mock data for now
import getCurrentWeekFormatted from '@/utils/generateWeek';


const ShiftScheduler: React.FC = () => {
  const [staffList, setStaffList] = useState<Staff[]>([]);
  const [schedule, setSchedule] = useState<ScheduleData>({});
  const [weekDays, setWeekDays] = useState<DayInfo[]>([]);

  useEffect(() => {
    // TODO: Replace with actual API calls to fetch staff and schedule
    setStaffList(mockStaff);
    setSchedule(mockInitialSchedule);
    setWeekDays(getCurrentWeekFormatted());
  }, []);

  const onDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;

    // Dropped outside the list
    if (!destination) {
      return;
    }

    // Dropped in the same place
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    // Parse IDs
    const [sourceStaffId, sourceDate] = source.droppableId.split('-');
    const [destStaffId, destDate] = destination.droppableId.split('-');
    const assignmentId = draggableId; // The draggableId is the assignmentId

    setSchedule((prevSchedule) => {
        const newSchedule = JSON.parse(JSON.stringify(prevSchedule)); // Deep copy

        // Find the shift being moved
        let movingShift: AssignedShift | undefined;
        if (newSchedule[sourceStaffId] && newSchedule[sourceStaffId][sourceDate]) {
            const sourceShifts = newSchedule[sourceStaffId][sourceDate];
            const shiftIndex = sourceShifts.findIndex(shift => shift.assignmentId === assignmentId);
            if (shiftIndex > -1) {
                 // Remove from source
                [movingShift] = sourceShifts.splice(shiftIndex, 1);
            }
        }

        if (!movingShift) {
            console.error("Could not find the shift to move!");
            return prevSchedule; // Return original state if shift not found
        }

        // Update shift's staffId and date
        movingShift.staffId = destStaffId;
        movingShift.date = destDate;

        // Ensure destination arrays exist
        if (!newSchedule[destStaffId]) {
            newSchedule[destStaffId] = {};
        }
        if (!newSchedule[destStaffId][destDate]) {
            newSchedule[destStaffId][destDate] = [];
        }

        // Add to destination at the correct index
        newSchedule[destStaffId][destDate].splice(destination.index, 0, movingShift);

        // TODO: Here you would likely make an API call to save the updated schedule
        console.log('Updated Schedule:', newSchedule);

        return newSchedule;
    });

  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div style={{ fontSize:"2rem", padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        
        <div style={{ border: '1px solid #ccc', borderRadius: '4px', overflow: 'hidden' }}>
            {/* Header Row */}
            <div style={{ display: 'flex', borderBottom: '1px solid #ccc', backgroundColor: '#f0f0f0', fontWeight: 'bold' }}>
                <div style={{ width: '150px', padding: '10px', borderRight: '1px solid #ccc' }}>Staff</div>
                {weekDays.map(day => (
                    <div key={day.formattedDate} style={{ flex: 1, padding: '10px', borderRight: '1px solid #ccc', minWidth: '120px', textAlign: 'center' }}>
                        <div>{day.day}</div>
                        <div>{day.date}</div>
                    </div>
                ))}
            </div>

            {/* Staff Rows */}
            {staffList.map((staff) => (
                <StaffRow
                    key={staff.id}
                    staff={staff}
                    days={weekDays}
                    shifts={schedule[staff.id] || {}} // Pass only shifts for the current staff
                />
            ))}
        </div>
        {/* TODO: Add a draggable pool of available shift templates */}
        {/*
        <div style={{ marginTop: '20px', padding: '10px', border: '1px dashed #ccc' }}>
          <h3>Available Shifts (Drag to Schedule)</h3>
          // Render draggable ShiftTemplates here
        </div>
        */}
      </div>
    </DragDropContext>
  );
};

export default ShiftScheduler;