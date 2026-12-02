<script>
	import CategorySection from '#lib/components/CategorySection.svelte';
	import SeoMetaTags from '#lib/components/SEOMetaTags.svelte';
	import { projectCategories } from '#lib/data/index.js';
	import { fade } from 'svelte/transition';
</script>

<SeoMetaTags
	title="Projects"
	description="Android apps, desktop applications and web projects built by ae app labs."
/>

<section class="section" transition:fade|global>
	<div class="container">
		<h1 class="is-sr-only">Projects</h1>
		{#each projectCategories as category (category.category)}
			<CategorySection {category} />
		{/each}
	</div>
</section>
