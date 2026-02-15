<script lang="ts">
	import Item from '$lib/Item.svelte';
	import type { Todo } from '$lib/types';

	let todos: Todo[] = $state([
		{ id: 1, title: 'Learn SvelteKit', completed: false },
		{ id: 2, title: 'Build a TodoMVC app', completed: true }
	]);
</script>

<h1>Todos by SvelteKit</h1>

{#each todos as todo (todo.id)}
	<Item {todo} onDelete={() => {}} editTodoTitle={() => {}}></Item>
{/each}
