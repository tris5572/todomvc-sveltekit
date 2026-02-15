<script lang="ts">
	import Item from '$lib/Item.svelte';
	import { getTodos } from '$lib/todos.svelte';

	let todos = getTodos();
</script>

<h1>Todos by SvelteKit</h1>

{#each todos as todo (todo.id)}
	<Item {todo} onDelete={() => {}} editTodoTitle={() => {}}></Item>
{/each}
