import type { Filter } from '$lib/types';

const allowedFilters = new Set<Filter>(['all', 'active', 'completed']);

function normalizeFilter(value: string | undefined): Filter {
	if (value && allowedFilters.has(value as Filter)) {
		return value as Filter;
	}
	return 'all';
}

export function load({ params }: { params: { filter?: string } }) {
	const filter = normalizeFilter(params.filter);

	return {
		filter
	};
}
