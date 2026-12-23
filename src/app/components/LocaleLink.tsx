import Link from "next/link";
import { useLocale } from "next-intl";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/** next/link for site paths. "/about" becomes "/en/about", so no redirect. */
export default function LocaleLink({ href, ...props }: Props) {
	const locale = useLocale();
	return (
		<Link href={href === "/" ? `/${locale}` : `/${locale}${href}`} {...props} />
	);
}

/** `a` for MDX, where guides link to tools as "/salary-calculator". */
export function MdxLink({ href = "", ...props }: ComponentProps<"a">) {
	const style = {
		color: "var(--primary)",
		textDecoration: "underline",
		fontWeight: 500,
	};
	return href.startsWith("/") ? (
		<LocaleLink href={href} style={style} {...props} />
	) : (
		<a href={href} style={style} {...props} />
	);
}
