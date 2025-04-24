export type PlaceFormData = {
  id?: string;
  name: string;
  lat: string;
  lng: string;
  address: string;
  city: string;
  country: string;
  companyId: string;
};

export type PlaceModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: PlaceFormData) => void;
  initialData?: PlaceFormData;
};
