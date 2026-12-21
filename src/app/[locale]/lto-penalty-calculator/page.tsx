import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { ogImages } from "../../../lib/og";
import ToolFallback from "../../components/ToolFallback";
import ToolPageBottom from "../../components/ToolPageBottom";
import Client from "./Client";

export function generateMetadata(): Metadata {
	const title = "LTO Late Registration Penalty Calculator | PHTools";
	const description =
		"Check exactly how much your MVUC fine is for late vehicle registration in the Philippines.";

	return {
		title,
		description,
		openGraph: {
			images: ogImages({
				tool: "lto-penalty-calculator",
				title,
				desc: description,
			}),
		},
	};
}

export default async function LtoPenaltyPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	setRequestLocale((await params).locale);
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "SoftwareApplication",
		name: "LTO Penalty Calculator",
		applicationCategory: "UtilityApplication",
		operatingSystem: "All",
		description:
			"Check exactly how much your MVUC fine is for late vehicle registration in the Philippines.",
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
			<ToolPageBottom slug="lto-late-registration-penalty" />
		</>
	);
}
