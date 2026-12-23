import { describe, expect, it } from "vitest";
import { calculateSSSMaternity } from "../src/core/calculators/sssMaternity";

const six = (msc: number) => Array(6).fill(msc);

describe("SSS Maternity Logic", () => {
	it("caps each salary credit at 20,000", () => {
		expect(calculateSSSMaternity(six(35000), 105).benefit).toBeCloseTo(70000);
		expect(calculateSSSMaternity(six(35000), 120).benefit).toBeCloseTo(80000);
		expect(calculateSSSMaternity(six(35000), 60).benefit).toBeCloseTo(40000);
	});

	it("uses the actual credit below the cap", () => {
		expect(calculateSSSMaternity(six(15000), 105).benefit).toBeCloseTo(52500);
	});
});
