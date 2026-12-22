'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

/** Filters live in the address bar, so results can be shared and bookmarked. */
export function useProductFilters() {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	function navigate(parameters: URLSearchParams, shouldScroll: boolean) {
		router.push(`${pathname}?${parameters}`, { scroll: shouldScroll });
	}

	function setFilter(name: string, value: string | null) {
		const parameters = new URLSearchParams(searchParams);
		parameters.delete('page');

		if (value) {
			parameters.set(name, value);
		} else {
			parameters.delete(name);
		}

		navigate(parameters, false);
	}

	function toggleInList(name: string, currentValues: string[], value: string) {
		const nextValues = currentValues.includes(value)
			? currentValues.filter((currentValue) => currentValue !== value)
			: [...currentValues, value];

		setFilter(name, nextValues.join(','));
	}

	function resetFilters() {
		const search = searchParams.get('search');
		navigate(new URLSearchParams(search ? { search } : {}), false);
	}

	function goToPage(page: number) {
		const parameters = new URLSearchParams(searchParams);
		parameters.set('page', String(page));
		navigate(parameters, true);
	}

	return { setFilter, toggleInList, resetFilters, goToPage };
}
