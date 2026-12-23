import { SSS_BENEFIT_MSC_CAP } from "./sssMaternity";

export function calculateSSSPension(amsc: number, cys: number) {
	const capped = Math.min(amsc, SSS_BENEFIT_MSC_CAP);
	if (cys < 10) return { formula1: 0, formula2: 0, pension: 0 };
	const formula1 = 300 + 0.2 * capped + 0.02 * capped * (cys - 10);
	const formula2 = 0.4 * capped;
	const floor = cys >= 20 ? 2400 : 1200;
	return { formula1, formula2, pension: Math.max(formula1, formula2, floor) };
}
