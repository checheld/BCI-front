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

// Represents the assignment of a shift to a specific staff member on a specific date// En el archivo types.ts
export interface AssignedShift {
  assignmentId: string; // Puedes usar el _id del shift como ID
  staffId: string; // El _id de la ubicación (location_id)
  date: string; // Formato 'YYYY-MM-DD'
  startTime: string; // Formato 'HH:mm'
  endTime: string; // Formato 'HH:mm'
  name: string; // El nombre del turno
  employeeId: string; // El _id del empleado
  employeeName: string; // Nombre completo del empleado (opcional, para mostrar)
  // ... otras propiedades del shift que necesites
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