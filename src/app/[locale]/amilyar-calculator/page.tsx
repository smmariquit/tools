import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { ogImages } from "../../../lib/og";
import ToolFallback from "../../components/ToolFallback";
import ToolPageBottom from "../../components/ToolPageBottom";
import Client from "./Client";

export function generateMetadata(): Metadata {
	const title = "Amilyar (Real Property Tax) Calculator | PHTools";
	const description =
		"Estimate your annual Philippine Real Property Tax (RPT) including the Special Education Fund (SEF) based on Local Government Code rates.";

	return {
		title,
		description,
		openGraph: {
			images: ogImages({
				tool: "amilyar-calculator",
				title,
				desc: description,
			}),
		},
	};
}

export default async function AmilyarPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	setRequestLocale((await params).locale);
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "SoftwareApplication",
		name: "Amilyar (Real Property Tax) Calculator",
		applicationCategory: "BusinessApplication",
		operatingSystem: "All",
		description:
			"Estimate your annual Philippine Real Property Tax (RPT) including the Special Education Fund (SEF) based on Local Government Code rates.",
		offers: {
			"@type": "Offer",
			price: "0",
			priceCurrency: "PHP",
		},
	};

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<Suspense
				fallback={
					<ToolFallback name={jsonLd.name} description={jsonLd.description} />
				}
			>
				<Client />
			</Suspense>
			<ToolPageBottom slug="amilyar-real-property-tax-guide" />
		</>
	);
}
