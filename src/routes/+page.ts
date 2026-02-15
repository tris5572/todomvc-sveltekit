import { getTodos } from '$lib/todos.svelte';

export function load() {
	return {
		todos: getTodos()
	};
}
