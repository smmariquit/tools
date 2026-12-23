import { useTranslations } from "next-intl";

export default function TrustBadge({
	year,
	lastReviewed,
}: {
	year: number;
	lastReviewed: string;
}) {
	const t = useTranslations("TrustBadge");
	return (
		<div
			style={{
				display: "flex",
				alignItems: "flex-start",
				gap: "12px",
				backgroundColor: "rgba(16, 185, 129, 0.1)",
				border: "1px solid rgba(16, 185, 129, 0.3)",
				padding: "12px 16px",
				borderRadius: "8px",
				marginBottom: "24px",
			}}
		>
			<span style={{ fontSize: "20px" }}></span>
			<div>
				<strong
					style={{
						display: "block",
						color: "#065f46",
						fontSize: "14px",
						marginBottom: "4px",
					}}
				>
					{t("title", { year: String(year) })}
				</strong>
				<p
					style={{
						margin: 0,
						fontSize: "14px",
						color: "var(--text-secondary)",
						lineHeight: 1.4,
					}}
				>
					{t("message", { date: lastReviewed })}
				</p>
			</div>
		</div>
	);
}
