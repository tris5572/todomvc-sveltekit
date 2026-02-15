<script lang="ts">
	import './style.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<main>
	<h1>Todos by SvelteKit</h1>
	{@render children()}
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
