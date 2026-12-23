import { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { toolCategories } from "../../../../lib/routes";
import BackButton from "../../../components/BackButton";
import Link from "../../../components/LocaleLink";

function slugify(text: string) {
	return text
		.toLowerCase()
		.replace(/&/g, "and")
		.replace(/[\s\W-]+/g, "-")
		.replace(/^-+|-+$/g, "");
}

export async function generateStaticParams() {
	return toolCategories.map((cat) => ({
		slug: slugify(cat.category),
	}));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const resolvedParams = await params;
	const categoryData = toolCategories.find(
		(cat) => slugify(cat.category) === resolvedParams.slug,
	);
	if (!categoryData) return {};
	return {
		title: `${categoryData.category} Calculators & Tools | PHTools`,
		description: `${categoryData.items.length} free ${categoryData.category.toLowerCase()} calculators for the Philippines, each with a guide to the formula it uses.`,
	};
}

export default async function CategoryHubPage({
	params,
}: {
	params: Promise<{ locale: string; slug: string }>;
}) {
	setRequestLocale((await params).locale);
	const resolvedParams = await params;
	const categoryData = toolCategories.find(
		(cat) => slugify(cat.category) === resolvedParams.slug,
	);

	if (!categoryData) {
		notFound();
	}

	return (
		<div style={{ maxWidth: "1000px", margin: "0 auto", padding: "40px 20px" }}>
			<div style={{ marginBottom: "24px" }}>
				<BackButton fallbackHref="/categories">
					Back to all categories
				</BackButton>
			</div>
			<h1 style={{ marginBottom: "16px", fontSize: "2.2rem" }}>
				{categoryData.category} Utilities
			</h1>
			<div
				style={{
					marginBottom: "40px",
					backgroundColor: "var(--info-bg)",
					padding: "24px",
					borderRadius: "12px",
					border: "1px solid var(--info-bg)",
					color: "var(--text-secondary)",
				}}
			>
				<p style={{ margin: 0, lineHeight: 1.6 }}>
					These are all {categoryData.items.length} calculators in{" "}
					{categoryData.category}. Each page has a guide below the calculator
					that explains the formula and works through an example. Results are
					estimates, so confirm them with the agency or school before you act on
					them.
				</p>
			</div>

			<div
				style={{
					display: "grid",
					gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
					gap: "16px",
				}}
			>
				{categoryData.items.map((item) => (
					<Link
						key={item.path}
						href={item.path}
						style={{
							padding: "20px",
							backgroundColor: "var(--surface-color)",
							border: "1px solid var(--border-color)",
							borderRadius: "8px",
							textDecoration: "none",
							color: "inherit",
							display: "block",
							transition: "transform 0.2s ease",
						}}
						className="hub-tool-card"
					>
						<h2
							style={{
								fontSize: "1.1rem",
								marginBottom: "8px",
								color: "var(--text-primary)",
							}}
						>
							{item.name}
						</h2>
						<p
							style={{
								color: "var(--text-secondary)",
								fontSize: "0.9rem",
								margin: 0,
								lineHeight: 1.4,
							}}
						>
							{item.desc}
						</p>
					</Link>
				))}
			</div>
		</div>
	);
}
