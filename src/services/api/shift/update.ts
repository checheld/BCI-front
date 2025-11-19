import { AxiosError } from "axios";
import instance from "../set";
import { IError } from "@/common/models/error";
import { IShift } from "@/common/models/shift";

export const updateShift = async (shift: Partial<IShift>, id: string) => {
	try {
		const { status } = await instance.patch(`/shift/${id}`, shift);
		return { status, error: "" };
	} catch (e) {
		const error = (e as AxiosError).response!.data! as IError;
		return { status: error.statusCode, error: error.message };
	}
};
