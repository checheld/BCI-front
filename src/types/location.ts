export type Place = {
  id: string;
  address: string;
  city: string;
  companyId: string;
  country: string;
  lat: string;
  lng: string;
  name: string;
  createdAt: string;
};

export type PlaceFormData = {
  id?: string;
  address: string;
  city: string;
  companyId: string;
  country: string;
  lat: string;
  lng: string;
  name: string;
};
