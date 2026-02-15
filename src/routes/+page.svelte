<script lang="ts">
	import Item from '$lib/Item.svelte';

	export const ssr = false;

	let { data } = $props();
</script>

{#each data.todos as todo (todo.id)}
	<Item {todo} onDelete={() => {}} editTodoTitle={() => {}}></Item>
{/each}
