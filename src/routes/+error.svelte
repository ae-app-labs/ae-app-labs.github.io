<script>
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status === 404 ? 'Page not found' : 'Something went wrong'} | ae app labs</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="section">
	<div class="container has-text-centered">
		{#if page.status === 404}
			<h1 class="is-size-1 is-family-secondary my-4">Oops! That is a 404.</h1>
			<p class="my-2">The page you are looking for does not exist or has moved.</p>
		{:else}
			<h1 class="is-size-2 is-family-secondary my-4">Something went wrong ({page.status})</h1>
			<p class="my-2">{page.error?.message}</p>
		{/if}

		<div class="buttons is-centered py-4">
			<a href="/" class="button is-warning is-rounded">Take me home</a>
			<a href="/tutorials" class="button is-link is-outlined is-rounded">Tutorials</a>
			<a href="/courses" class="button is-link is-outlined is-rounded">Courses</a>
			<a href="/projects" class="button is-link is-outlined is-rounded">Projects</a>
		</div>
	</div>
</section>
