<script>
	import ContactForm from '#lib/components/ContactForm.svelte';
	import SeoMetaTags from '#lib/components/SEOMetaTags.svelte';

	let { data } = $props();
	const post = $derived(data.policy);
</script>

<SeoMetaTags
	sectionName="Privacy Policy"
	title={post.title}
	description="Privacy policy for the {post.title} app by ae app labs."
/>

<section class="section">
	<div class="container">
		<div class="columns">
			<div class="column is-3">
				<h1 class="is-size-3 is-family-secondary section-title">{post.title} Privacy Policy</h1>
			</div>
			<div class="column is-8">
				{@html post.html}

				<p class="mt-2">The privacy policy for this app was last updated on {post.lastUpdated}.</p>
			</div>
		</div>
	</div>
</section>

<div class="wrapper">
	<ContactForm />
</div>

<style>
	.wrapper {
		margin-top: -2em;
	}
</style>
