import type { PageLoad } from './$types';
import { normalizeFilter } from '$lib/utils';

export const ssr = false;

export const load: PageLoad = ({ params }) => {
	const filter = normalizeFilter(params.filter);

	return {
		filter
	};
};
