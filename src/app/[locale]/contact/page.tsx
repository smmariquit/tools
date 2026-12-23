import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export const metadata: Metadata = {
	title: "Contact PHTools | Questions and Corrections",
	description:
		"Email or message the PHTools maintainer with a question, a bug report or a correction to a Philippine rate, table or formula.",
};

export default async function Contact({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	setRequestLocale((await params).locale);
	return (
		<div style={{ maxWidth: "600px", margin: "0 auto", paddingBottom: "40px" }}>
			<div
				className="page-header"
				style={{ marginBottom: "24px", textAlign: "center" }}
			>
				<h1 className="page-title">Contact Us</h1>
				<p className="page-subtitle">
					Have a question or a feature request? Let us know.
				</p>
			</div>

			<div
				className="card"
				style={{ textAlign: "center", padding: "40px 20px" }}
			>
				<p
					style={{
						color: "var(--text-primary)",
						marginBottom: "16px",
						fontSize: "16px",
					}}
				>
					You can reach us directly at:
				</p>
				<a
					href="mailto:semariquit@gmail.com"
					style={{
						fontSize: "20px",
						fontWeight: "bold",
						color: "var(--primary)",
						textDecoration: "none",
					}}
				>
					semariquit@gmail.com
				</a>
				<p
					style={{
						color: "var(--text-secondary)",
						margin: "24px 0 8px",
						fontSize: "16px",
					}}
				>
					Or connect on LinkedIn:
				</p>
				<a
					href="https://www.linkedin.com/in/stimmie"
					target="_blank"
					rel="noopener noreferrer"
					style={{
						display: "inline-flex",
						alignItems: "center",
						gap: "6px",
						fontSize: "18px",
						fontWeight: "bold",
						color: "var(--primary)",
						textDecoration: "none",
					}}
				>
					<FaLinkedin size={18} aria-hidden="true" />
					linkedin.com/in/stimmie
				</a>
				<p
					style={{
						color: "var(--text-secondary)",
						margin: "24px 0 8px",
						fontSize: "16px",
					}}
				>
					Or on GitHub:
				</p>
				<a
					href="https://github.com/smmariquit"
					target="_blank"
					rel="noopener noreferrer"
					style={{
						display: "inline-flex",
						alignItems: "center",
						gap: "6px",
						fontSize: "18px",
						fontWeight: "bold",
						color: "var(--primary)",
						textDecoration: "none",
					}}
				>
					<FaGithub size={18} aria-hidden="true" />
					github.com/smmariquit
				</a>
			</div>

			<div className="card" style={{ marginTop: "24px", lineHeight: 1.7 }}>
				<h2 style={{ fontSize: "20px", marginBottom: "12px" }}>
					Reporting a wrong number
				</h2>
				<p style={{ marginBottom: "12px" }}>
					Corrections are the most useful emails we get. Please include these
					details.
				</p>
				<ul style={{ paddingLeft: "24px", marginBottom: "24px" }}>
					<li>the calculator or guide you were using</li>
					<li>the inputs you entered and the result you got</li>
					<li>the result you expected</li>
					<li>a link to the agency table or issuance, if you have it</li>
				</ul>
				<p style={{ marginBottom: "24px" }}>
					We check the report against the agency&apos;s own page. If a guide
					changes, the fix is listed in its changelog.
				</p>
				<h2 style={{ fontSize: "20px", marginBottom: "12px" }}>
					Asking for a new calculator
				</h2>
				<p style={{ marginBottom: "24px" }}>
					Tell us what you need to compute and which rule or table it follows. A
					real example with numbers helps a lot.
				</p>
				<h2 style={{ fontSize: "20px", marginBottom: "12px" }}>
					What we can&apos;t help with
				</h2>
				<p style={{ margin: 0 }}>
					PHTools is not a government office. We can&apos;t look up your SSS,
					PhilHealth, Pag-IBIG or BIR records, file anything for you or give tax
					or legal advice. Please contact the agency for those. Don&apos;t email
					us ID numbers or account details.
				</p>
			</div>
		</div>
	);
}
