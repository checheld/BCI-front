import { IEmployee } from "@/common/models/employee";
import { IPlace } from "@/common/models/place";
import { IShift } from "@/common/models/shift";
import { ITerms } from "@/common/models/terms";

type Arr = ITerms | IEmployee | IPlace | IShift;

function delDuplicateFields(firstArr: Partial<Arr>, secArr: Arr) {
	const updatedArr = firstArr;
	for (const key in firstArr) {
		firstArr[key as keyof typeof firstArr] === secArr[key as keyof typeof secArr] &&
			delete updatedArr[key as keyof typeof updatedArr];
	}

	return updatedArr as Partial<Arr>;
}

export default delDuplicateFields;
