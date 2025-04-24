import { type IplaceResponse, type Iplace } from './place.types';

export const unpackPlaceResponse = (data: IplaceResponse[]): Iplace[] => {
  return data.map(item => unpackSinglePlaceResponse(item));
};

export const unpackSinglePlaceResponse = (data: IplaceResponse): Iplace => {
  return {
    id: data._id,
    companyId: data.company_id,
    name: data.name,
    lat: data.lat,
    lng: data.lng,
    address: data.address,
    city: data.city,
    country: data.country,
    createdAt: data.created_at,
  };
};
