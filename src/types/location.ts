export interface LocationShift {
    _id: string;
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


export interface AssignedShift {
    assignmentId: string; // Puedes usar el _id del shift como ID
    staffId: string; // El _id de la ubicación (location_id)
    date: string; // Formato 'YYYY-MM-DD'
    startTime: string; // Formato 'HH:mm'
    endTime: string; // Formato 'HH:mm'
    name: string; // El nombre del turno
    employeeId: string; // El _id del empleado
    employeeName: string; // Nombre completo del empleado (opcional, para mostrar)
    
  }