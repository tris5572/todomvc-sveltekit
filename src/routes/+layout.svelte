<script lang="ts">
	import './style.css';
	import Add from '$lib/Add.svelte';
	import favicon from '$lib/assets/favicon.svg';
	import Footer from '$lib/Footer.svelte';
	import { addTodo, clearCompleted, getRemainingCount } from '$lib/todos.svelte';
	import { page } from '$app/state';

	let { children } = $props();

	let filter = $derived(page.data.filter);
	let remaining = $derived(getRemainingCount());
	let filterLabel = $derived(
		filter === 'active' ? 'Active' : filter === 'completed' ? 'Completed' : 'All'
	);
	let title = $derived(
		filterLabel === 'All' ? 'Todos by SvelteKit' : `Todos by SvelteKit - ${filterLabel}`
	);
</script>

<svelte:head>
	<title>{title}</title>
	<link rel="icon" href={favicon} />
</svelte:head>

<main>
	<h1>Todos by SvelteKit</h1>
	<Add onAdd={addTodo} />
	{@render children()}
	<Footer {remaining} {filter} {clearCompleted} />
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
