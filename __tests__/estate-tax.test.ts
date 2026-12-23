import { describe, expect, it } from "vitest";
import { calculateEstateTax } from "../src/core/calculators/estateTax";

describe("Estate tax", () => {
	it("has no medical deduction", () => {
		expect(calculateEstateTax(15000000, 8000000, 0).estateTaxDue).toBe(120000);
	});

	it("caps the family home at 10M", () => {
		expect(calculateEstateTax(18000000, 12000000, 0).netEstate).toBe(3000000);
	});
});
