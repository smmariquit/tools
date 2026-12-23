import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

export const metadata: Metadata = {
	title: "Privacy Policy | PHTools",
	description:
		"What PHTools collects, which cookies and analytics it uses, how Google advertising cookies work on the site and how to reach the data protection contact.",
};

export default async function PrivacyPolicy({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	setRequestLocale((await params).locale);
	return (
		<div style={{ maxWidth: "800px", margin: "0 auto", paddingBottom: "40px" }}>
			<div className="page-header" style={{ marginBottom: "24px" }}>
				<h1 className="page-title">Privacy Policy</h1>
				<p className="page-subtitle">Last Updated: December 24, 2026</p>
			</div>

			<div
				className="card"
				style={{ color: "var(--text-primary)", overflowWrap: "anywhere" }}
			>
				<p style={{ marginBottom: "16px" }}>
					At PHTools, accessible from phtools.me, one of our main priorities is
					the privacy of our visitors. This Privacy Policy document contains
					types of information that is collected and recorded by PHTools and how
					we use it.
				</p>

				<h2
					style={{ fontSize: "18px", marginTop: "24px", marginBottom: "12px" }}
				>
					1. Information We Collect
				</h2>
				<p style={{ marginBottom: "16px" }}>
					We do not require you to create an account or provide personal
					information to use our standard calculators. Calculations run on your
					device, and we do not store what you enter on our servers.
				</p>
				<p style={{ marginBottom: "16px" }}>
					The Copy link button on many calculators makes a link with your inputs
					in it (such as a salary amount). Anyone who opens that link can see
					those numbers. Our web host receives them with the page request, and
					the Google scripts on the page can read them from the address. Share
					those links only with people you trust.
				</p>

				<h2
					style={{ fontSize: "18px", marginTop: "24px", marginBottom: "12px" }}
				>
					2. Log Files
				</h2>
				<p style={{ marginBottom: "16px" }}>
					PHTools follows a standard procedure of using log files. These files
					log visitors when they visit websites. The information collected by
					log files include internet protocol (IP) addresses, browser type,
					Internet Service Provider (ISP), date and time stamp, referring/exit
					pages, and possibly the number of clicks. These are not linked to any
					information that is personally identifiable.
				</p>

				<h2
					style={{ fontSize: "18px", marginTop: "24px", marginBottom: "12px" }}
				>
					3. Cookies and Web Beacons
				</h2>
				<p style={{ marginBottom: "16px" }}>
					Like any other website, PHTools uses &quot;cookies&quot;. These
					cookies are used to store information including visitors&apos;
					preferences, and the pages on the website that the visitor accessed or
					visited.
				</p>

				<h2
					style={{ fontSize: "18px", marginTop: "24px", marginBottom: "12px" }}
				>
					4. Analytics
				</h2>
				<p style={{ marginBottom: "16px" }}>
					We use Google Analytics and PostHog to understand how the site is used
					in aggregate: which pages are visited, session counts, device type,
					and approximate location (country or city level). These services use
					cookies or similar identifiers. We do not use analytics data to
					identify individual visitors. What you type into a calculator is not
					sent to them, unless it is already in the address because you opened a
					copied link. You can opt out of Google Analytics using the browser
					add-on at{" "}
					<a
						href="https://tools.google.com/dlpage/gaoptout"
						target="_blank"
						rel="noopener noreferrer"
					>
						https://tools.google.com/dlpage/gaoptout
					</a>
					.
				</p>

				<h2
					style={{ fontSize: "18px", marginTop: "24px", marginBottom: "12px" }}
				>
					5. Google AdSense and Advertising Cookies
				</h2>
				<p style={{ marginBottom: "16px" }}>
					We use Google AdSense to serve ads on PHTools. Google and its
					third-party partners use cookies and similar identifiers to serve ads
					based on your prior visits to PHTools and other websites.
					Google&apos;s use of advertising cookies lets it and its partners show
					ads based on your browsing across the web.
				</p>
				<p style={{ marginBottom: "16px" }}>
					You can opt out of personalized advertising at any time through{" "}
					<a
						href="https://adssettings.google.com/"
						target="_blank"
						rel="noopener noreferrer"
						style={{ color: "var(--primary)", textDecoration: "underline" }}
					>
						Google Ad Settings
					</a>
					. You can also opt out of third-party vendor cookies used for
					personalized advertising at{" "}
					<a
						href="https://www.aboutads.info/choices/"
						target="_blank"
						rel="noopener noreferrer"
						style={{ color: "var(--primary)", textDecoration: "underline" }}
					>
						aboutads.info
					</a>
					. For details on how Google handles data from partner sites, read{" "}
					<a
						href="https://policies.google.com/technologies/partner-sites"
						target="_blank"
						rel="noopener noreferrer"
						style={{ color: "var(--primary)", textDecoration: "underline" }}
					>
						How Google uses information from sites or apps that use our services
					</a>{" "}
					and{" "}
					<a
						href="https://policies.google.com/technologies/ads"
						target="_blank"
						rel="noopener noreferrer"
						style={{ color: "var(--primary)", textDecoration: "underline" }}
					>
						Google&apos;s Advertising Privacy Policy
					</a>
					.
				</p>

				<h2
					style={{ fontSize: "18px", marginTop: "24px", marginBottom: "12px" }}
				>
					6. Third-Party Advertising and Privacy Policies
				</h2>
				<p style={{ marginBottom: "16px" }}>
					Third-party ad servers and ad networks use technologies like cookies,
					JavaScript, or web beacons in ads and links served on PHTools. These
					requests go directly to your browser and automatically receive your IP
					address. We don&apos;t have access to or control over the cookies used
					by third-party advertisers.
				</p>
				<p style={{ marginBottom: "16px" }}>
					PHTools&apos;s Privacy Policy doesn&apos;t apply to other advertisers
					or websites. Check the respective privacy policies of those
					third-party ad servers for more details on their practices and how to
					opt out.
				</p>

				<h2
					style={{ fontSize: "18px", marginTop: "24px", marginBottom: "12px" }}
				>
					7. Consent
				</h2>
				<p style={{ marginBottom: "16px" }}>
					By using our website, you hereby consent to our Privacy Policy and
					agree to its Terms and Conditions.
				</p>

				<h2
					style={{ fontSize: "18px", marginTop: "24px", marginBottom: "12px" }}
				>
					8. Data Retention & Privacy Rights
				</h2>
				<p style={{ marginBottom: "16px" }}>
					In accordance with the Data Privacy Act of 2012 (Republic Act No.
					10173) and the guidelines set by the{" "}
					<a
						href="https://privacy.gov.ph/"
						target="_blank"
						rel="noopener noreferrer"
						style={{ color: "var(--primary)", textDecoration: "underline" }}
					>
						National Privacy Commission (NPC)
					</a>
					, you have the right to be informed, object to processing, access, and
					rectify your data. For any inquiries regarding data retention, data
					deletion, or other privacy concerns, please contact our designated
					Data Protection Officer at:{" "}
					<a
						href="mailto:semariquit@gmail.com"
						style={{ color: "var(--primary)", textDecoration: "underline" }}
					>
						semariquit@gmail.com
					</a>
					.
				</p>
			</div>
		</div>
	);
}
