/* eslint-disable @typescript-eslint/naming-convention */
import { MpInstances } from '../RequestAxios/RequestAxiosPublic';
import { unpackClockListsResponse, unpackSingleClockListResponse } from './clockList.mapper';
import { type IclockListResponse, type IclockList } from './clockList.types';

const clockListsUrl = '/clock-lists';
const clockListsByCompanyUrl = (companyId: string) => `${clockListsUrl}/company/${companyId}`;
const updateClockListUrl = (id: string) => `${clockListsUrl}/${id}`;

export const getClockLists = async () => {
  const { data } = await MpInstances.buffedInstances.crm.get<IclockListResponse[]>(clockListsUrl);
  return unpackClockListsResponse(data);
};

export const getClockListById = async (id: string) => {
  const { data } = await MpInstances.buffedInstances.crm.get<IclockListResponse>(updateClockListUrl(id));
  return unpackSingleClockListResponse(data);
};

export const getClockListsByCompany = async (companyId: string) => {
  const { data } = await MpInstances.buffedInstances.crm.get<IclockListResponse[]>(clockListsByCompanyUrl(companyId));
  return unpackClockListsResponse(data);
};

export const createClockList = async ({
  companyId,
  shiftId,
  items,
  enabled,
  header,
  body,
  footer,
  button,
  sections,
}: {
  companyId: string;
  shiftId: string;
  items: Array<{ label: string }>;
  enabled: boolean;
  header: string;
  body: string;
  footer: string;
  button: string;
  sections: string;
}) => {
  const { data } = await MpInstances.buffedInstances.crm.post<IclockListResponse>(clockListsUrl, {
    company_id: companyId,
    shift_id: shiftId,
    items,
    enabled,
    header,
    body,
    footer,
    button,
    sections,
  });
  return unpackSingleClockListResponse(data);
};

export const updateClockList = async ({
  id,
  companyId,
  shiftId,
  items,
  enabled,
  header,
  body,
  footer,
  button,
  sections,
}: {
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
}) => {
  if (!id) {
    throw new Error('ID is required for updating a clock list');
  }

  const { data } = await MpInstances.buffedInstances.crm.put<IclockListResponse>(updateClockListUrl(id), {
    company_id: companyId,
    shift_id: shiftId,
    items,
    enabled,
    header,
    body,
    footer,
    button,
    sections,
  });
  return unpackSingleClockListResponse(data);
};

export const deleteClockList = async (id: string) => {
  const data = await MpInstances.buffedInstances.crm.delete(updateClockListUrl(id));
  return data;
};
