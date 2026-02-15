import type { Filter } from '$lib/types';
import type { PageLoad } from './$types';
import { isFilter } from '$lib/utils';

const allowedFilters = new Set<Filter>(['all', 'active', 'completed']);

function normalizeFilter(value: string | undefined): Filter {
	if (value && isFilter(value) && allowedFilters.has(value)) {
		return value;
	}
	return 'all';
}

export const load: PageLoad = ({ params }) => {
	const filter = normalizeFilter(params.filter);

	return {
		filter
	};
};
