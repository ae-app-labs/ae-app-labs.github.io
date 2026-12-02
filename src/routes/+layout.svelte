<script>
	import Analytics from '#lib/components/Analytics.svelte';
	import Navbar from '#lib/components/Navbar.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import '../styles/main.scss';

	let { children } = $props();
</script>

<Analytics />

<a class="skip-link" href="#main-content">Skip to content</a>

<Navbar />

<main id="main-content" tabindex="-1">
	{@render children()}
</main>

<Footer />
