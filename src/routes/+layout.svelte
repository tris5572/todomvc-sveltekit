<script lang="ts">
	import './style.css';
	import Add from '$lib/Add.svelte';
	import favicon from '$lib/assets/favicon.svg';
	import Footer from '$lib/Footer.svelte';
	import { addTodo, clearCompleted, getRemainingCount } from '$lib/todos.svelte';
	import { page } from '$app/state';
	import { isFilter } from '$lib/utils';

	let { children } = $props();

	let filter = $derived(isFilter(page.data.filter) ? page.data.filter : 'all');
	let remaining = $derived(getRemainingCount());
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<main>
	<h1>Todos by SvelteKit</h1>
	<Add onAdd={addTodo}></Add>
	{@render children()}
	<Footer {remaining} {filter} {clearCompleted}></Footer>
</main>

<style>
	main {
		width: 40rem;
		margin: 0 auto;
	}

	h1 {
		padding: 0.6rem 0;
		color: var(--brand);
		text-align: center;
	}
</style>
