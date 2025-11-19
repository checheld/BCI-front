import { AxiosError } from "axios";
import instance from "../set";
import { ITerms } from "@/common/models/terms";
import { IError } from "@/common/models/error";

export const updateTerms = async (terms: Partial<ITerms>, id: string) => {
	try {
		const { data, status } = await instance.patch(`/terms/${id}`, terms);
		return { data, status, error: "" };
	} catch (e) {
		const error = (e as AxiosError).response!.data! as IError;
		return { status: error.statusCode, error: error.message };
	}
};
