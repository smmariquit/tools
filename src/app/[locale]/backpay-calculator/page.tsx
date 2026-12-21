import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { ogImages } from "../../../lib/og";
import ToolFallback from "../../components/ToolFallback";
import ToolPageBottom from "../../components/ToolPageBottom";
import BackpayClient from "./Client";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "BackpayCalculator" });

	return {
		title: t("title"),
		description: t("subtitle"),
		openGraph: {
			images: ogImages({
				tool: "backpay-calculator",
				title: t("title"),
				desc: t("subtitle"),
			}),
		},
	};
}

export default async function BackpayCalculatorPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);
	const t = await getTranslations({ locale, namespace: "BackpayCalculator" });
	return (
		<>
			<Suspense
				fallback={
					<ToolFallback name={t("title")} description={t("subtitle")} />
				}
			>
				<BackpayClient />
			</Suspense>
			<ToolPageBottom slug="philippine-backpay-computation-guide" />
		</>
	);
}
