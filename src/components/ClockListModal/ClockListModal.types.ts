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
  onSubmit: (data: ClockListFormData) => void;
  initialData?: ClockListFormData;
  shiftOptions: Array<{ value: string; label: string }>;
};
