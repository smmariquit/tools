import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { ogImages } from "../../../lib/og";
import ToolFallback from "../../components/ToolFallback";
import ToolPageBottom from "../../components/ToolPageBottom";
import PagibigAffordabilityClient from "./Client";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({
		locale,
		namespace: "PagibigAffordability",
	});

	return {
		title: t("title"),
		description: t("subtitle"),
		openGraph: {
			images: ogImages({
				tool: "pagibig-affordability-calculator",
				title: t("title"),
				desc: t("subtitle"),
			}),
		},
	};
}

export default async function PagibigAffordabilityCalculatorPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	setRequestLocale((await params).locale);
	const t = await getTranslations({
		locale: (await params).locale,
		namespace: "PagibigAffordability",
	});
	return (
		<>
			<Suspense
				fallback={
					<ToolFallback name={t("title")} description={t("subtitle")} />
				}
			>
				<PagibigAffordabilityClient />
			</Suspense>
			<ToolPageBottom slug="pagibig-housing-loan-affordability-guide" />
		</>
	);
}
