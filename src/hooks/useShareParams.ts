import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useMemo, useSyncExternalStore } from "react";

const queries = new Map<string, string>();
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
	listeners.add(listener);
	return () => {
		listeners.delete(listener);
	};
}

/**
 * Calculator inputs for share links. They stay in memory and out of the
 * address bar, because analytics and ad scripts read the address.
 */
export function useShareParams() {
	const pathname = usePathname();
	const opened = useSearchParams();
	const edited = useSyncExternalStore(
		subscribe,
		() => queries.get(pathname) ?? null,
		() => null,
	);
	const params = useMemo(
		() => new URLSearchParams(edited ?? opened.toString()),
		[edited, opened],
	);
	const setParams = useCallback(
		(next: URLSearchParams) => {
			queries.set(pathname, next.toString());
			for (const listener of listeners) listener();
		},
		[pathname],
	);
	return [params, setParams] as const;
}

/** The current page address with the inputs added. */
export function shareUrl() {
	const query = queries.get(window.location.pathname);
	if (query === undefined) return window.location.href;
	const base = window.location.origin + window.location.pathname;
	return query ? `${base}?${query}` : base;
}
