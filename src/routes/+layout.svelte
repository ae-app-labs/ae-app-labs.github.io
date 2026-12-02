<script>
	import Analytics from '#lib/components/Analytics.svelte';
	import Navbar from '#lib/components/Navbar.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import { onNavigate } from '$app/navigation';
	import '../styles/main.scss';

	let { children } = $props();

	// Animate page changes with the View Transitions API where the browser supports it.
	// Elements sharing a view-transition-name (e.g. a case study's title on its card and
	// on its page) morph between pages; the styles live in src/styles/ui.scss.
	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		// Same-page navigations (e.g. #contact) just scroll
		if (navigation.from?.url.pathname === navigation.to?.url.pathname) return;

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<Analytics />

<a class="skip-link" href="#main-content">Skip to content</a>

<Navbar />

<main id="main-content" tabindex="-1">
	{@render children()}
</main>

<Footer />
