<script lang="ts">
	import Item from '$lib/Item.svelte';
	import { deleteTodo, editTodoTitle, getTodos } from '$lib/todos.svelte';
	import type { Filter } from '$lib/types';

	export const ssr = false;

	let { data } = $props<{ data: { filter: Filter } }>();
	let filter = $derived(data.filter);
	let todos = $derived(getTodos(filter));
</script>

<div class="items">
	{#each todos as todo (todo.id)}
		<Item {todo} onDelete={deleteTodo} {editTodoTitle}></Item>
	{/each}
</div>

<style>
	.items {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
</style>
