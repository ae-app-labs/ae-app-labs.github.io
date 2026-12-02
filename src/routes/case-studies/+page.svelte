<script>
	import SeoMetaTags from '#lib/components/SEOMetaTags.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { caseStudies } from '#lib/data/index.js';
	import { fade } from 'svelte/transition';
</script>

<SeoMetaTags
	title="Case Studies"
	description="Branding and UI/UX design case studies from ae app labs, from research and wireframes to the final design."
/>

<section class="section list-cases" transition:fade|global>
	<div class="container has-text-centered">
		<h1 class="is-sr-only">Case Studies</h1>
		<figure>
			<blockquote class="is-size-2 mb-2 is-family-secondary">“Every great design begins with an even better story.”</blockquote>
			<figcaption>Lorinda Mamo, Designer</figcaption>
		</figure>
	</div>
</section>

<section class="section list-cases pb-6">
	<div class="container">
		<div class="columns is-multiline">
			{#each caseStudies as caseStudy (caseStudy.slug)}
				<div class="column is-12-mobile is-6-tablet is-4-desktop fadeInUp">
					<article class="card is-shadowless is-slightly-rounded has-background-info">
						<div class="card-image grow-effect">
							<figure class="image">
								<a href={caseStudy.articleUrl} tabindex="-1" aria-hidden="true">
									<img src={caseStudy.previewImage} alt="" loading="lazy" decoding="async" />
								</a>
							</figure>
						</div>
						<div class="card-content">
							<div class="content">
								<div class="py-2">
									<span class="tag is-rounded is-link">{caseStudy.type}</span>
									<span class="ml-2">{caseStudy.creationDate}</span>
								</div>
								<h2 class="title is-4 is-capitalized is-subtle-link mb-2 pb-2">
									<a href={caseStudy.articleUrl} class="has-text-white">{caseStudy.title}</a>
								</h2>
								<p>{caseStudy.description}</p>
								<p>
									<a href={caseStudy.articleUrl} class="is-link">
										Read Article<span class="is-sr-only">: {caseStudy.title}</span>
										<Icon name="arrow-right" class="ml-2" />
									</a>
								</p>
							</div>
						</div>
					</article>
				</div>
			{/each}
		</div>
	</div>
</section>
