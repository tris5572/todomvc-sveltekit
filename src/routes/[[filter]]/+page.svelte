<script lang="ts">
	import Item from '$lib/Item.svelte';
	import Footer from '$lib/Footer.svelte';
	import {
		clearCompleted,
		deleteTodo,
		editTodoTitle,
		getRemainingCount,
		getTodos
	} from '$lib/todos.svelte';
	import type { Filter } from '$lib/types';

	export const ssr = false;

	let { data } = $props<{ data: { filter: Filter } }>();
	let filter = $derived(data.filter);
	let todos = $derived(getTodos(filter));
	let remaining = $derived(getRemainingCount());
</script>

<div class="items">
	{#each todos as todo (todo.id)}
		<Item {todo} onDelete={deleteTodo} {editTodoTitle}></Item>
	{/each}
</div>

<Footer {remaining} {filter} {clearCompleted}></Footer>

<style>
	.items {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
</style>
