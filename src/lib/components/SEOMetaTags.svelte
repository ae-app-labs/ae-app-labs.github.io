<script>
	import { page } from '$app/state';
	import { SITE_URL, SITE_NAME } from '#lib/data/site.js';

	/**
	 * Per-page title, description, canonical URL and social sharing tags.
	 * `image` may be absolute or site-relative; it is always emitted as an absolute URL.
	 */
	let { sectionName = '', title = '', description = '', image = '', imageAlt = '' } = $props();

	const canonicalUrl = $derived(SITE_URL + (page.url.pathname === '/' ? '' : page.url.pathname));
	const imageUrl = $derived(
		!image ? '' : /^https?:\/\//.test(image) ? image : SITE_URL + '/' + image.replace(/^\//, '')
	);
	const documentTitle = $derived([title, sectionName, SITE_NAME].filter(Boolean).join(' | '));
</script>

<svelte:head>
	<title>{documentTitle}</title>
	<link rel="canonical" href={canonicalUrl} />
	<meta name="description" content={description} />

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />

	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />

	{#if imageUrl}
		<meta property="og:image" content={imageUrl} />
		<meta property="og:image:alt" content={imageAlt} />
		<meta name="twitter:card" content="summary_large_image" />
		<meta name="twitter:image" content={imageUrl} />
		<meta name="twitter:image:alt" content={imageAlt} />
	{:else}
		<meta name="twitter:card" content="summary" />
	{/if}
</svelte:head>
