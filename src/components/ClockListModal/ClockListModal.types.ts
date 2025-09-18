import { type Iemployee } from '@/services/api/employee/employee.types';
import { type Place } from '@/types/location';

export type ClockListFormData = {
  id?: string;
  companyId: string;
  shiftId: string;
  items: Array<{ label: string }>;
  enabled: boolean;
  header: string;
  body: string;
  footer: string;
  button: string;
  sections: string;
};

export type ClockListModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (formData: ClockListFormData) => void;
  initialData?: ClockListFormData;
  shiftOptions: Array<{ value: string; label: string }>;
  employees: Iemployee[];
  locations: Place[];
  fetchShifts: (locationId?: string, employeeId?: string) => void;
};
