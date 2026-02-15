<script lang="ts">
	import './style.css';
	import favicon from '$lib/assets/favicon.svg';
	import Footer from '$lib/Footer.svelte';
	import { clearCompleted, getRemainingCount } from '$lib/todos.svelte';
	import type { Filter } from '$lib/types';
	import { page } from '$app/state';

	let { children } = $props();
	let filter = $derived((page.data.filter as Filter) ?? 'all');
	let remaining = $derived(getRemainingCount());
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<main>
	<h1>Todos by SvelteKit</h1>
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
