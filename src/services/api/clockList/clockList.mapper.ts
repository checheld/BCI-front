import { type IclockListResponse, type IclockList } from './clockList.types';

export const unpackClockListsResponse = (data: IclockListResponse[]): IclockList[] => {
  return data.map(item => unpackSingleClockListResponse(item));
};

export const unpackSingleClockListResponse = (data: IclockListResponse): IclockList => {
  return {
    id: data._id,
    companyId: data.company_id,
    shiftId: data.shift_id,
    items: data.items,
    enabled: data.enabled,
    header: data.header,
    body: data.body,
    footer: data.footer,
    button: data.button,
    sections: data.sections,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  };
};
