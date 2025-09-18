/* eslint-disable @typescript-eslint/naming-convention */
import { TUserSettingsFormData } from "@/components/SettingsModal/SettingsModal";
import { MpInstances } from "../RequestAxios/RequestAxiosPublic";
import { unpackCompanyResponse } from "./company.mapper";

const companiesUrl = "/companies";
const getCompanyUrl = (id: string) => `${companiesUrl}/${id}`;

export const getCompany = async (id: string) => {
  const response = await MpInstances.buffedInstances.crm.get(getCompanyUrl(id));
  const data: unknown = response.data;

  return unpackCompanyResponse(data);
};

export const createCompany = async ({
  name,
  description,
  timezone,
  phoneNumber,
}: {
  name: string;
  description: string;
  timezone: string;
  phoneNumber: string;
}) => {
  const { data } = await MpInstances.buffedInstances.crm.post<unknown>(
    companiesUrl,
    {
      name,
      description,
      timezone,
      phone_number: phoneNumber,
    }
  );

  return data;
};

export const updateCompany = async (data: TUserSettingsFormData) => {
  const res = await MpInstances.buffedInstances.crm.put(
    `${companiesUrl}/${data.companyId}`,
    {
      ...data,
      phone_number: data.staffManagerWhatsappNumber,
    }
  );
  return res.data;
};
