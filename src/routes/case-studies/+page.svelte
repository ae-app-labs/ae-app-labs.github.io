<script>
	import SeoMetaTags from '#lib/components/SEOMetaTags.svelte';
	import Card from '#lib/components/Card.svelte';
	import { caseStudies } from '#lib/data/index.js';
	import { reveal } from '#lib/actions/reveal.js';
</script>

<SeoMetaTags
	title="Case Studies"
	description="Branding and UI/UX design case studies from ae app labs, from research and wireframes to the final design."
/>

<section class="section">
	<div class="container">
		<div class="section-intro">
			<p class="eyebrow">Selected work</p>
			<h1 class="is-size-2 is-family-secondary">Case Studies</h1>
			<figure class="mt-3">
				<blockquote class="is-size-5">“Every great design begins with an even better story.”</blockquote>
				<figcaption class="is-size-6 mt-1">Lorinda Mamo, Designer</figcaption>
			</figure>
		</div>

		<div class="ae-grid" use:reveal={{ children: true }}>
			{#each caseStudies as caseStudy (caseStudy.slug)}
				<Card
					href={caseStudy.articleUrl}
					headingLevel={2}
					title={caseStudy.title}
					text={caseStudy.description}
					image={caseStudy.previewImage}
					tags={[caseStudy.type]}
					date={caseStudy.creationDate}
					action="Read case study"
					transitionName="case-title-{caseStudy.slug}"
				/>
			{/each}
		</div>
	</div>
</section>
