import type { Filter } from './types';

/**
 * 渡された値が Filter のいずれかであるかを判定する型ガード
 */
export function isFilter(value: unknown): value is Filter {
	return value === 'all' || value === 'active' || value === 'completed';
}

/** 不正な値を all にフォールバックして正規化する */
export function normalizeFilter(value: unknown): Filter {
	return isFilter(value) ? value : 'all';
}
