import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { ogImages } from "../../../lib/og";
import ToolFallback from "../../components/ToolFallback";
import ToolPageBottom from "../../components/ToolPageBottom";
import GSISPensionClient from "./Client";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "GSISPension" });
	return {
		title: t("title"),
		description: t("subtitle"),
		openGraph: {
			images: ogImages({
				tool: "gsis-pension-calculator",
				title: t("title"),
				desc: t("subtitle"),
			}),
		},
	};
}

export default async function Page({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);
	const t = await getTranslations({ locale: locale, namespace: "GSISPension" });
	return (
		<>
			<Suspense
				fallback={
					<ToolFallback name={t("title")} description={t("subtitle")} />
				}
			>
				<GSISPensionClient />
			</Suspense>
			<ToolPageBottom slug="how-to-compute-gsis-pension" />
		</>
	);
}
