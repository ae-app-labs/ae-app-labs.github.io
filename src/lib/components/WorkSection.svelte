<script>
	import Card from './Card.svelte';
	import Carousel from './Carousel.svelte';
	import Icon from './Icon.svelte';
	import { selectedWork } from '#lib/data/index.js';
	import { reveal } from '#lib/actions/reveal.js';
</script>

<section id="work" class="section has-background-info py-6" aria-labelledby="work-title">
	<div class="container">
		<div class="section-intro" use:reveal>
			<p class="eyebrow">Selected work</p>
			<h2 id="work-title" class="is-size-2 is-family-secondary">Design and development we're proud of</h2>
			<p class="is-size-5 mt-3">Branding and UI/UX case studies, open source apps and design concepts, from research to release.</p>
		</div>

		<div use:reveal>
			<Carousel items={selectedWork} key={(work) => work.key} label="Selected work">
				{#snippet item(work)}
					<Card {...work} />
				{/snippet}
			</Carousel>
		</div>

		<div class="section-links">
			<a href="/case-studies" class="is-link is-uppercase">All case studies <Icon name="arrow-right" /></a>
			<a href="/projects" class="is-link is-uppercase">All projects <Icon name="arrow-right" /></a>
			<a href="https://www.behance.net/midhunharikumar" class="is-link is-uppercase" target="_blank" rel="noreferrer">
				More on Behance <Icon name="external-link" />
			</a>
		</div>
	</div>
</section>
