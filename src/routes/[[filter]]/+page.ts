import type { Filter } from '$lib/types';
import { isFilter } from '$lib/utils';

const allowedFilters = new Set<Filter>(['all', 'active', 'completed']);

function normalizeFilter(value: string | undefined): Filter {
	if (value && isFilter(value) && allowedFilters.has(value)) {
		return value;
	}
	return 'all';
}

export function load({ params }: { params: { filter?: string } }) {
	const filter = normalizeFilter(params.filter);

	return {
		filter
	};
}
