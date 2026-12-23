import { act, renderHook } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { shareUrl, useShareParams } from "../src/hooks/useShareParams";

vi.mock("next/navigation", () => ({
	usePathname: () => "/en/salary-calculator",
	useSearchParams: () => new URLSearchParams("salary=1"),
}));

it("keeps inputs out of the address and puts them in the share link", () => {
	window.history.replaceState(null, "", "/en/salary-calculator");
	const { result } = renderHook(() => useShareParams());
	expect(result.current[0].get("salary")).toBe("1");

	act(() => result.current[1](new URLSearchParams("salary=12345")));

	expect(result.current[0].get("salary")).toBe("12345");
	expect(window.location.search).toBe("");
	expect(shareUrl()).toBe(
		`${window.location.origin}/en/salary-calculator?salary=12345`,
	);
});
