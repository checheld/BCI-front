import { Staff, Shift, AssignedShift, ScheduleData } from './types';

export const mockStaff: Staff[] = [
  { id: 'staff-1', name: 'Alice Smith' },
  { id: 'staff-2', name: 'Bob Johnson' },
  { id: 'staff-3', name: 'Charlie Brown' },
];

// Available shift templates (could be dragged from a separate pool)
export const mockShiftTemplates: Shift[] = [
    { id: 'shift-tpl-1', startTime: '09:00', endTime: '17:00', label: 'Day Shift' },
    { id: 'shift-tpl-2', startTime: '14:00', endTime: '22:00', label: 'Swing Shift' },
    { id: 'shift-tpl-3', startTime: '22:00', endTime: '06:00', label: 'Night Shift' },
];

// Example initial schedule
export const mockInitialSchedule: ScheduleData = {
  'staff-1': {
    '2023-12-25': [
      { assignmentId: 'assign-1', id: 'shift-tpl-1', staffId: 'staff-1', date: '2023-12-25', startTime: '09:00', endTime: '17:00', label: 'Day Shift' },
    ],
    '2023-12-27': [
       { assignmentId: 'assign-2', id: 'shift-tpl-1', staffId: 'staff-1', date: '2023-12-27', startTime: '09:00', endTime: '17:00', label: 'Day Shift' },
    ],
  },
  'staff-2': {
    '2023-12-26': [
      { assignmentId: 'assign-3', id: 'shift-tpl-2', staffId: 'staff-2', date: '2023-12-26', startTime: '14:00', endTime: '22:00', label: 'Swing Shift' },
    ],
  },
    'staff-3': {
    '2023-12-28': [
        { assignmentId: 'assign-4', id: 'shift-tpl-3', staffId: 'staff-3', date: '2023-12-28', startTime: '22:00', endTime: '06:00', label: 'Night Shift' },
    ]
    }
};

// Helper to generate unique assignment IDs
let assignmentCounter = 5;
export const generateAssignmentId = () => `assign-${assignmentCounter++}`;