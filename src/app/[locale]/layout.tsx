import type { Metadata, Viewport } from "next";
import "../globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Caveat, Inter } from "next/font/google";
import Link from "next/link";
import Script from "next/script";

const inter = Inter({
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700", "800"],
	variable: "--font-inter",
	display: "swap",
});

const caveat = Caveat({
	subsets: ["latin"],
	weight: ["600", "700"],
	variable: "--font-caveat",
	display: "swap",
});

import { NextIntlClientProvider } from "next-intl";
import {
	getMessages,
	getTranslations,
	setRequestLocale,
} from "next-intl/server";
import { ThemeProvider } from "../../components/ThemeProvider";
import Canonical from "../components/Canonical";
import CookieConsent from "../components/CookieConsent";
import WavyDivider from "../components/doodle/WavyDivider";
import Logo from "../components/Logo";
import Navbar from "./components/Navbar";
import { PostHogProvider } from "./providers";

const locales = ["en", "tl", "ceb"];

export function generateStaticParams() {
	return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
	themeColor: "var(--primary)",
};

export const metadata: Metadata = {
	metadataBase: new URL("https://www.phtools.me"),
	title: "PH Tools & Calculators | Free Online Utilities",
	description:
		"Free, accurate calculators and tools for Filipinos. Compute your SSS, PhilHealth, Pag-IBIG, tax, net pay, and more.",
	manifest: "/manifest.json",
	icons: {
		icon: 'data:image/svg+xml,<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="2" width="18" height="20" rx="4" fill="%230d47a1" /><rect x="6" y="5" width="12" height="6" rx="1" fill="white" /><circle cx="8" cy="15" r="1.5" fill="white" /><circle cx="12" cy="15" r="1.5" fill="white" /><circle cx="16" cy="15" r="1.5" fill="white" /><circle cx="8" cy="19" r="1.5" fill="white" /><circle cx="12" cy="19" r="1.5" fill="white" /><circle cx="16" cy="19" r="1.5" fill="white" /></svg>',
	},
	openGraph: {
		title: "PH Tools & Calculators | Free Online Utilities",
		description:
			"Free, accurate calculators and tools for Filipinos. Compute your SSS, PhilHealth, Pag-IBIG, tax, net pay, and more.",
		url: "https://www.phtools.me",
		siteName: "PHTools",
		locale: "en_PH",
		type: "website",
		images: [
			{
				url: "/api/og?title=PH%20Tools%20%26%20Calculators&desc=Free%2C%20accurate%20calculators%20and%20tools%20for%20the%20Philippines.",
				width: 1200,
				height: 630,
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "PH Tools & Calculators",
		description: "Free, accurate calculators and tools for Filipinos.",
		images: [
			"/api/og?title=PH%20Tools%20%26%20Calculators&desc=Free%2C%20accurate%20calculators%20and%20tools%20for%20the%20Philippines.",
		],
	},
};

export default async function RootLayout({
	children,
	params,
}: Readonly<{
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}>) {
	const { locale } = await params;
	setRequestLocale(locale);
	const messages = await getMessages();
	const t = await getTranslations("Footer");

	return (
		<html
			lang={locale}
			suppressHydrationWarning
			className={`${inter.variable} ${caveat.variable}`}
		>
			<head>
				<Script
					id="theme-init"
					strategy="beforeInteractive"
					dangerouslySetInnerHTML={{
						__html: `(function(){try{var t=localStorage.getItem("theme")||"system";var d=t==="system"?(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):t;document.documentElement.setAttribute("data-theme",d);document.documentElement.style.colorScheme=d==="dark"?"dark":"light"}catch(e){}})();`,
					}}
				/>
				{/* ponytail: Grow by Mediavine (faves.grow.me) disabled during
					    AdSense re-review — a competing ad/engagement network on the page
					    reads as "made-for-ads" to reviewers. Restore after approval. */}
				{/* ponytail: plain loader only, no ad slots (AdBanner stays null). A
					    static tag in the server HTML is what AdSense site verification
					    and the crawler read, a script injected after hydration is not.
					    Keep it a bare script, Next's <Script> adds data-nscript. */}
				{/* /tl and /ceb repeat the English articles, and Cebuano is not an
					    AdSense-supported language, so only /en carries the ad code. */}
				{locale === "en" && (
					<script
						async
						src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9785940474424207"
						crossOrigin="anonymous"
					/>
				)}
				{/* GA4 exists to verify sessions for the Journey by Mediavine
					    application; PostHog stays the real analytics. */}
				<Script
					src="https://www.googletagmanager.com/gtag/js?id=G-YJ28N6X4CX"
					strategy="afterInteractive"
				/>
				<Script id="ga4" strategy="afterInteractive">
					{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-YJ28N6X4CX');`}
				</Script>
			</head>
			<body>
				<a href="#main-content" className="skip-to-content">
					{t("skipToContent")}
				</a>
				<Canonical />
				<ThemeProvider>
					<NextIntlClientProvider messages={messages}>
						<PostHogProvider>
							<Navbar />

							<main
								id="main-content"
								style={{ minHeight: "calc(100vh - 140px)", padding: "40px 0" }}
							>
								<div className="container">{children}</div>
							</main>

							<footer
								style={{
									backgroundColor: "var(--surface-color)",
									padding: "0 0 16px 0",
									marginTop: "auto",
								}}
							>
								<div className="container" style={{ marginBottom: "28px" }}>
									<WavyDivider />
								</div>
								<div className="container">
									<div
										style={{
											display: "flex",
											flexWrap: "wrap",
											justifyContent: "space-between",
											gap: "24px",
											marginBottom: "24px",
										}}
									>
										<div>
											<Link
												href={`/${locale}`}
												style={{
													display: "flex",
													alignItems: "center",
													gap: "8px",
													fontSize: "20px",
													fontWeight: 700,
													color: "var(--text-primary)",
													textDecoration: "none",
													letterSpacing: "-0.5px",
												}}
											>
												<Logo width={24} height={24} />
												<span>PHTools</span>
											</Link>
											<p
												style={{
													color: "var(--text-secondary)",
													fontSize: "14px",
													marginTop: "8px",
													maxWidth: "300px",
												}}
											>
												{t("tagline")}
											</p>
										</div>

										<div style={{ display: "flex", gap: "48px" }}>
											<div>
												<h4
													style={{
														fontSize: "14px",
														color: "var(--text-primary)",
														marginBottom: "12px",
														textTransform: "uppercase",
													}}
												>
													{t("company")}
												</h4>
												<div
													style={{
														display: "flex",
														flexDirection: "column",
														gap: "8px",
													}}
												>
													<Link
														href={`/${locale}/categories`}
														style={{
															color: "var(--text-secondary)",
															fontSize: "14px",
														}}
													>
														{t("allTools")}
													</Link>
													<Link
														href={`/${locale}/about`}
														style={{
															color: "var(--text-secondary)",
															fontSize: "14px",
														}}
													>
														{t("about")}
													</Link>
													<Link
														href={`/${locale}/faq`}
														style={{
															color: "var(--text-secondary)",
															fontSize: "14px",
														}}
													>
														{t("faq")}
													</Link>
													<Link
														href={`/${locale}/contact`}
														style={{
															color: "var(--text-secondary)",
															fontSize: "14px",
														}}
													>
														{t("contact")}
													</Link>
													<a
														href="https://kape.stimmie.dev"
														target="_blank"
														rel="noopener noreferrer"
														style={{
															color: "var(--text-secondary)",
															fontSize: "14px",
														}}
													>
														{t("coffee")}
													</a>
												</div>
											</div>

											<div>
												<h4
													style={{
														fontSize: "14px",
														color: "var(--text-primary)",
														marginBottom: "12px",
														textTransform: "uppercase",
													}}
												>
													{t("legal")}
												</h4>
												<div
													style={{
														display: "flex",
														flexDirection: "column",
														gap: "8px",
													}}
												>
													<Link
														href={`/${locale}/privacy-policy`}
														style={{
															color: "var(--text-secondary)",
															fontSize: "14px",
														}}
													>
														{t("privacy")}
													</Link>
													<Link
														href={`/${locale}/editorial-policy`}
														style={{
															color: "var(--text-secondary)",
															fontSize: "14px",
														}}
													>
														{t("editorial")}
													</Link>
													<Link
														href={`/${locale}/terms-of-use`}
														style={{
															color: "var(--text-secondary)",
															fontSize: "14px",
														}}
													>
														{t("terms")}
													</Link>
													<Link
														href={`/${locale}/accessibility`}
														style={{
															color: "var(--text-secondary)",
															fontSize: "14px",
														}}
													>
														{t("accessibility")}
													</Link>
												</div>
											</div>
										</div>
									</div>

									<div
										style={{
											borderTop: "1px solid var(--border-color)",
											paddingTop: "16px",
											textAlign: "center",
											color: "var(--text-secondary)",
											fontSize: "14px",
										}}
									>
										<p>{t("copyright", { year: new Date().getFullYear() })}</p>
										<p
											style={{
												marginTop: "8px",
												fontSize: "14px",
												maxWidth: "800px",
												margin: "8px auto 0 auto",
												lineHeight: "1.5",
											}}
										>
											{t("disclaimer")}
										</p>
									</div>
								</div>
							</footer>
							<CookieConsent />
							<Analytics />
						</PostHogProvider>
					</NextIntlClientProvider>
				</ThemeProvider>
			</body>
		</html>
	);
}
