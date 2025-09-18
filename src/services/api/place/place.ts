/* eslint-disable @typescript-eslint/naming-convention */
import { MpInstances } from "../RequestAxios/RequestAxiosPublic";
import { unpackPlaceResponse, unpackSinglePlaceResponse } from "./place.mapper";
import { type IplaceResponse, type Iplace } from "./place.types";

const placesUrl = "/locations";
const locationsByCompanyUrl = (companyId: string) =>
  `${placesUrl}/company/${companyId}`;
const updatePlacetUrl = (id: string) => `${placesUrl}/${id}`;

export const getPlaces = async () => {
  const { data } =
    await MpInstances.buffedInstances.crm.get<IplaceResponse[]>(placesUrl);

  return unpackPlaceResponse(data);
};

export const getPlaceById = async (id: string) => {
  const { data } = await MpInstances.buffedInstances.crm.get<IplaceResponse>(
    updatePlacetUrl(id)
  );
  return unpackSinglePlaceResponse(data);
};

export const getPlacesByCompany = async (companyId: string) => {
  const { data } = await MpInstances.buffedInstances.crm.get<IplaceResponse[]>(
    locationsByCompanyUrl(companyId)
  );
  return unpackPlaceResponse(data);
};

export const createPlace = async ({
  name,
  lat,
  lng,
  address,
  city,
  country,
  companyId,
}: {
  name: string;
  lat: string;
  lng: string;
  address: string;
  city: string;
  country: string;
  companyId: string;
}) => {
  const { data } = await MpInstances.buffedInstances.crm.post<IplaceResponse>(
    placesUrl,
    {
      company_id: companyId,
      name,
      lat,
      lng,
      address,
      city,
      country,
    }
  );
  return unpackSinglePlaceResponse(data);
};

export const updatePlace = async ({
  id,
  name,
  lat,
  lng,
  address,
  city,
  country,
  companyId,
}: {
  id?: string;
  name: string;
  lat: string;
  lng: string;
  address: string;
  city: string;
  country: string;
  companyId: string;
}) => {
  if (!id) {
    throw new Error("ID is required for updating a place");
  }

  const { data } = await MpInstances.buffedInstances.crm.put<IplaceResponse>(
    updatePlacetUrl(id),
    {
      name,
      lat,
      lng,
      address,
      city,
      country,
      company_id: companyId,
    }
  );
  return unpackSinglePlaceResponse(data);
};

export const deletePlace = async (id: string) => {
  const data = await MpInstances.buffedInstances.crm.delete(
    updatePlacetUrl(id)
  );
  return data;
};
