import { AxiosError } from "axios";
import instance from "../set";
import { IEmployee } from "@/common/models/employee";
import { IError } from "@/common/models/error";

export const updateEmployee = async (employee: Partial<IEmployee>, id: string) => {
	try {
		const { data, status } = await instance.patch(`/employer/${id}`, employee);
		return { data, status, error: "" };
	} catch (e) {
		const error = (e as AxiosError).response!.data! as IError;
		return { status: error.statusCode, error: error.message };
	}
};
