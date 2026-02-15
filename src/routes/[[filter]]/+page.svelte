<script lang="ts">
	import Item from '$lib/Item.svelte';
	import { deleteTodo, editTodoTitle, getTodos } from '$lib/todos.svelte';
	import type { PageData } from './$types';

	export const ssr = false;

	let { data }: { data: PageData } = $props();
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
