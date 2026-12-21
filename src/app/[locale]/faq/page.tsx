import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import Client from "./Client";

export const metadata: Metadata = {
	title: "FAQ | PHTools Calculators and Data Sources",
	description:
		"Answers on how accurate the PHTools calculators are, which 2026 Philippine rates they use, and how your inputs are handled.",
};

export default async function FaqPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	setRequestLocale((await params).locale);
	return <Client />;
}
