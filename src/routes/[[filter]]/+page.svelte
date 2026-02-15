<script lang="ts">
	import Item from '$lib/Item.svelte';
	import { deleteTodo, editTodoTitle, getTodos, toggleTodoCompleted } from '$lib/todos.svelte';

	let { data } = $props();
	let filter = $derived(data.filter);
	let todos = $derived(getTodos(filter));
</script>

<div class="items">
	{#each todos as todo (todo.id)}
		<Item {todo} onDelete={deleteTodo} {editTodoTitle} onToggleCompleted={toggleTodoCompleted} />
	{/each}
</div>

<style>
	.items {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
</style>
