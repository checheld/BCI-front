/* eslint-disable @typescript-eslint/naming-convention */
import { MpInstances } from "../RequestAxios/RequestAxiosPublic";
import {
  unpackEmployeesResponse,
  unpackSingleEmployeeResponse,
} from "./employee.mapper";
import {
  type IemployeeResponse,
  type Iemployee,
  TNewEmployees,
} from "./employee.types";

const employeesUrl = "/employees";
const updateEmployeeUrl = (id: string) => `${employeesUrl}/${id}`;
const sendInviteUrl = (id: string) => `${employeesUrl}/${id}/send-invite`;

export const getEmployees = async () => {
  const { data } =
    await MpInstances.buffedInstances.crm.get<IemployeeResponse[]>(
      employeesUrl
    );

  return unpackEmployeesResponse(data);
};

export const createEmployee = async ({
  firstName,
  lastName,
  phoneNumber,
  companyId,
}: {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  companyId: string;
}) => {
  const { data } =
    await MpInstances.buffedInstances.crm.post<IemployeeResponse>(
      employeesUrl,
      {
        first_name: firstName,
        last_name: lastName,
        phone_number: phoneNumber,
        company_id: companyId,
      }
    );

  return unpackSingleEmployeeResponse(data);
};

export const bulkCreateEmployees = async (
  formData: FormData
): Promise<Iemployee[]> => {
  const { data } = await MpInstances.buffedInstances.crm.post<TNewEmployees>(
    `${employeesUrl}/upload-csv`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return unpackEmployeesResponse(data.createdEmployees);
};

export const updateEmployee = async ({
  id,
  firstName,
  lastName,
  phoneNumber,
}: {
  id: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
}) => {
  const { data } = await MpInstances.buffedInstances.crm.put<IemployeeResponse>(
    updateEmployeeUrl(id),
    {
      first_name: firstName,
      last_name: lastName,
      phone_number: phoneNumber,
    }
  );

  return data;
};

export const deleteEmployee = async (id: string) => {
  const data = await MpInstances.buffedInstances.crm.delete(
    updateEmployeeUrl(id)
  );

  return data;
};

export const sendInvite = async (id: string) => {
  const data = await MpInstances.buffedInstances.crm.post(sendInviteUrl(id));
  return data;
};
