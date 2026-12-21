import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { ogImages } from "../../../lib/og";
import ToolFallback from "../../components/ToolFallback";
import ToolPageBottom from "../../components/ToolPageBottom";
import FreelanceRateClient from "./Client";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "FreelanceRate" });

	return {
		title: t("title"),
		description: t("subtitle"),
		openGraph: {
			images: ogImages({
				tool: "freelance-rate-calculator",
				title: t("title"),
				desc: t("subtitle"),
			}),
		},
	};
}

export default async function FreelanceRateCalculatorPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	setRequestLocale((await params).locale);
	const t = await getTranslations({
		locale: (await params).locale,
		namespace: "FreelanceRate",
	});
	return (
		<>
			<Suspense
				fallback={
					<ToolFallback name={t("title")} description={t("subtitle")} />
				}
			>
				<FreelanceRateClient />
			</Suspense>
			<ToolPageBottom slug="freelance-hourly-rate-guide" />
		</>
	);
}
