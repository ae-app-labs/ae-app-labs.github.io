<script>
	import EmbedVideoCard from '#lib/components/EmbedVideoCard.svelte';
	import SeoMetaTags from '#lib/components/SEOMetaTags.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { tutorials } from '#lib/data/index.js';
	import { reveal } from '#lib/actions/reveal.js';
</script>

<SeoMetaTags
	title="Tutorials"
	description="Free video tutorials on UI design and front-end development, from wireframes to complete landing pages."
/>

<section class="section">
	<div class="container content">
		<div class="columns">
			<div class="column is-5">
				<h1 class="is-size-3 is-family-secondary">Design and Development Tutorials</h1>
				<p class="subtitle">
					See a list of curated video tutorials hosted on YouTube. These range from tutorials on UI design to complete landing page development.
				</p>
				<p class="is-size-4 pt-4">
					<a href="https://www.youtube.com/@aeapplabs" class="button is-link is-medium" target="_blank" rel="noreferrer">
						Visit Channel <Icon name="external-link" class="ml-2" />
					</a>
				</p>
			</div>
			<div class="column is-7" use:reveal={{ children: true }}>
				<!-- Newest first -->
				{#each tutorials as tutorial, index (tutorial.id)}
					<EmbedVideoCard {tutorial} highlighted={index === 0} />
				{/each}
			</div>
		</div>
	</div>
</section>
