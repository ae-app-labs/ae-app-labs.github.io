<script>
	import Icon from './Icon.svelte';
	import { caseStudies } from '#lib/data/index.js';

	/** @type {HTMLElement | undefined} */
	let track = $state();
	let atStart = $state(true);
	let atEnd = $state(false);

	function updateEdges() {
		if (!track) return;
		atStart = track.scrollLeft <= 4;
		atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
	}

	function scrollByPage(direction) {
		if (!track) return;
		const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		track.scrollBy({ left: direction * track.clientWidth * 0.9, behavior: reduceMotion ? 'auto' : 'smooth' });
	}

	$effect(() => {
		updateEdges();
	});
</script>

<svelte:window onresize={updateEdges} />

<section class="section has-background-info py-6" aria-labelledby="case-studies-title">
	<div class="container">
		<div class="slider-header">
			<h2 id="case-studies-title" class="is-family-secondary is-size-1">Case Studies</h2>
			<p class="my-4 is-size-5">A look at our branding and UI/UX Design projects and the process.</p>
			<a href="/case-studies" class="is-uppercase is-link">
				All Case Studies <Icon name="arrow-right" />
			</a>
		</div>

		<div class="carousel mt-5">
			<button type="button" class="carousel-button" aria-label="Previous case studies" disabled={atStart} onclick={() => scrollByPage(-1)}>
				<Icon name="chevron-left" size="1.75rem" />
			</button>

			<ul class="carousel-track" bind:this={track} onscroll={updateEdges} aria-label="Case studies">
				{#each caseStudies as caseStudy (caseStudy.slug)}
					<li class="carousel-item">
						<article class="card is-shadowless is-rounded case-card">
							<div class="card-image grow-effect">
								<figure class="image">
									<a href={caseStudy.articleUrl} tabindex="-1" aria-hidden="true">
										<img src={caseStudy.previewImage} alt="" loading="lazy" decoding="async" />
									</a>
								</figure>
							</div>
							<div class="card-content">
								<div class="content">
									<p>
										<span class="tag is-link is-rounded">{caseStudy.type}</span>
										<span class="ml-2">{caseStudy.creationDate}</span>
									</p>
									<h3 class="title is-capitalized is-4 mb-2 pb-2">{caseStudy.title}</h3>
									<p class="is-size-5">{caseStudy.description}</p>
									<p>
										<a href={caseStudy.articleUrl} class="button is-success has-text-black">
											Read Article<span class="is-sr-only">: {caseStudy.title}</span>
										</a>
									</p>
								</div>
							</div>
						</article>
					</li>
				{/each}
			</ul>

			<button type="button" class="carousel-button" aria-label="Next case studies" disabled={atEnd} onclick={() => scrollByPage(1)}>
				<Icon name="chevron-right" size="1.75rem" />
			</button>
		</div>
	</div>
</section>

<style>
	.carousel {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}
	.carousel-track {
		--gap: 1rem;
		display: flex;
		gap: var(--gap);
		flex: 1;
		min-width: 0;
		margin: 0;
		padding: 0;
		list-style: none;
		overflow-x: auto;
		scroll-snap-type: x mandatory;
		overscroll-behavior-x: contain;
		/* No visible scrollbar: the arrow buttons move it, touch users swipe,
		   and tabbing to a card's link scrolls that card into view. */
		scrollbar-width: none;
	}
	.carousel-track::-webkit-scrollbar {
		display: none;
	}
	.carousel-item {
		flex: 0 0 85%;
		scroll-snap-align: start;
		display: flex;
	}
	@media (min-width: 769px) {
		.carousel-item {
			flex-basis: calc((100% - var(--gap)) / 2);
		}
	}
	.case-card {
		background: #31718b;
		width: 100%;
	}
	.carousel-button {
		display: none;
		align-items: center;
		justify-content: center;
		width: 2.75rem;
		height: 2.75rem;
		border: 0;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.1);
		color: #f5f5f5;
		cursor: pointer;
	}
	.carousel-button:hover:not(:disabled) {
		background: rgba(255, 255, 255, 0.2);
	}
	.carousel-button:disabled {
		opacity: 0.3;
		cursor: default;
	}
	/* Touch devices swipe the track; mouse and trackpad users get buttons at any width */
	@media (hover: hover) and (pointer: fine) {
		.carousel-button {
			display: inline-flex;
		}
	}
</style>
