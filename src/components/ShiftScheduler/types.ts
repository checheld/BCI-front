export interface Location {
  id: string;
  name: string;
}

export interface Shift {
  id: string;
  startTime: string;
  endTime: string;
  label?: string; // Optional label for the shift
}

// Represents the assignment of a shift to a specific staff member on a specific date
export interface AssignedShift extends Shift {
  assignmentId: string; // Unique ID for this specific assignment instance
  staffId: string;
  date: string; // YYYY-MM-DD format
}

// Data structure to hold shifts organized by staff and date
export interface ScheduleData {
  [staffId: string]: {
    [date: string]: AssignedShift[];
  };
}

export interface DayInfo {
    day: string; // e.g., "Monday"
    date: string; // e.g., "25/12/2023" -> Needs conversion to YYYY-MM-DD for easier comparison
    formattedDate: string; // YYYY-MM-DD
}