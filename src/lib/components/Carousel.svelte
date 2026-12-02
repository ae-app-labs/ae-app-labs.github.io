<script>
	import Icon from './Icon.svelte';

	/**
	 * Horizontal scroll-snap carousel. Mouse users get previous/next buttons,
	 * touch users swipe, keyboard users tab through the items.
	 * @type {{ items: any[], key: (item: any) => string, label: string, item: import('svelte').Snippet<[any]> }}
	 */
	let { items, key, label, item } = $props();

	/** @type {HTMLElement | undefined} */
	let track = $state();
	let atStart = $state(true);
	let atEnd = $state(false);
	let progress = $state(0);

	function updateEdges() {
		if (!track) return;
		const max = track.scrollWidth - track.clientWidth;
		atStart = track.scrollLeft <= 4;
		atEnd = track.scrollLeft >= max - 4;
		progress = max > 0 ? track.scrollLeft / max : 0;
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

<div class="carousel">
	<div class="carousel-row">
		<button type="button" class="carousel-button" aria-label="Previous" disabled={atStart} onclick={() => scrollByPage(-1)}>
			<Icon name="chevron-left" size="1.75rem" />
		</button>

		<ul class="carousel-track" bind:this={track} onscroll={updateEdges} aria-label={label}>
			{#each items as entry (key(entry))}
				<li class="carousel-item">{@render item(entry)}</li>
			{/each}
		</ul>

		<button type="button" class="carousel-button" aria-label="Next" disabled={atEnd} onclick={() => scrollByPage(1)}>
			<Icon name="chevron-right" size="1.75rem" />
		</button>
	</div>
	<div class="carousel-progress" aria-hidden="true">
		<span style:transform="scaleX({Math.max(progress, 0.08)})"></span>
	</div>
</div>

<style>
	.carousel-row {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}
	.carousel-track {
		--gap: 1.25rem;
		display: flex;
		gap: var(--gap);
		flex: 1;
		min-width: 0;
		margin: 0;
		/* Room for the card hover lift and focus ring */
		padding: 0.5rem 0.25rem 1rem;
		list-style: none;
		overflow-x: auto;
		scroll-snap-type: x mandatory;
		scroll-padding-inline: 0.25rem;
		overscroll-behavior-x: contain;
		/* No visible scrollbar: the buttons, swiping and keyboard focus move it */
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
	.carousel-item > :global(*) {
		width: 100%;
	}
	@media (min-width: 769px) {
		.carousel-item {
			flex-basis: calc((100% - var(--gap)) / 2);
		}
	}
	@media (min-width: 1216px) {
		.carousel-item {
			flex-basis: calc((100% - 2 * var(--gap)) / 3);
		}
	}
	.carousel-button {
		display: none;
		align-items: center;
		justify-content: center;
		width: 2.75rem;
		height: 2.75rem;
		border: 0;
		border-radius: 50%;
		background: rgb(255 255 255 / 0.1);
		color: #f5f5f5;
		cursor: pointer;
		transition:
			background-color var(--dur) var(--ease-out),
			transform var(--dur-fast) var(--ease-out),
			opacity var(--dur) var(--ease-out);
	}
	.carousel-button:hover:not(:disabled) {
		background: rgb(255 255 255 / 0.2);
	}
	.carousel-button:active:not(:disabled) {
		transform: scale(0.92);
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
	.carousel-progress {
		height: 3px;
		margin: 0.5rem auto 0;
		max-width: 12rem;
		background: rgb(255 255 255 / 0.12);
		border-radius: 3px;
		overflow: hidden;
	}
	.carousel-progress span {
		display: block;
		height: 100%;
		background: var(--c-mint);
		transform-origin: left;
		transition: transform var(--dur-fast) linear;
	}
</style>
