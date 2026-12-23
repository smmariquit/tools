// NIRC Sec. 86 as amended by TRAIN (RA 10963) has no medical or funeral deduction.
export function calculateEstateTax(
	grossEstate: number,
	familyHome: number,
	otherDeductions: number,
) {
	const totalDeductions =
		5000000 + Math.min(familyHome, 10000000) + otherDeductions;
	const netEstate = Math.max(0, grossEstate - totalDeductions);
	return { totalDeductions, netEstate, estateTaxDue: netEstate * 0.06 };
}
