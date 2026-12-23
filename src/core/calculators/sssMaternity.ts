// Regular SSS benefits count at most a 20,000 salary credit (SSS Circular 2020-032,
// https://www.sss.gov.ph/maternity-benefit/, checked 2026-12-23).
export const SSS_BENEFIT_MSC_CAP = 20000;

export function calculateSSSMaternity(mscs: number[], days: number) {
	const totalMsc = mscs.reduce(
		(sum, msc) => sum + Math.min(msc, SSS_BENEFIT_MSC_CAP),
		0,
	);
	const adsc = totalMsc / 180;
	return { totalMsc, adsc, benefit: adsc * days };
}
