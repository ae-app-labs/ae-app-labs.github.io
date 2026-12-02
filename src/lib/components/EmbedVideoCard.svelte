<script>
	import Icon from './Icon.svelte';

	let { tutorial, highlighted = false } = $props();

	// The YouTube iframe is only created after the visitor asks to play, so the list page
	// doesn't load one player per tutorial.
	let playing = $state(false);
</script>

<div class="card mb-4">
	<div class="card-content" class:has-background-primary-dark={highlighted} class:has-background-info={!highlighted}>
		<p class="mb-2 has-text-centered">
			{#each tutorial.tags as tag (tag.id)}
				<span class="tag {tag.className} mr-2 mt-2">{tag.name}</span>
			{/each}
		</p>

		<div class="has-text-centered mt-4 py-4">
			{#if playing}
				<div class="video-frame">
					<iframe
						src="{tutorial.embedUrl}?controls=1&autoplay=1"
						title={tutorial.title}
						allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
						allowfullscreen
					></iframe>
				</div>
			{:else}
				<div class="grow-effect">
					<a
						href={tutorial.videoUrl}
						aria-label="Play video: {tutorial.title}"
						onclick={(e) => {
							e.preventDefault();
							playing = true;
						}}
					>
						<img src={tutorial.coverImage} alt="" loading="lazy" decoding="async" />
						<div class="play-overlay" aria-hidden="true">
							<svg width="74" height="74" viewBox="0 0 74 74" opacity=".9">
								<g transform="translate(-315 -3181)">
									<circle cx="37" cy="37" r="33" transform="translate(315 3181)" fill="#1fa591" stroke="#eaeaea" stroke-width="4" />
									<path d="M16,0,32,28H0Z" transform="translate(370 3200) rotate(90)" fill="#f3d55f" />
								</g>
							</svg>
						</div>
					</a>
				</div>
			{/if}
			<div class="has-text-left mt-4 ml-3">
				<a href={tutorial.videoUrl} class="has-text-white mt-2" target="_blank" rel="noreferrer">
					<h3>
						<Icon name="external-link" class="mr-2" />
						{tutorial.title}
					</h3>
				</a>
			</div>
		</div>
	</div>
</div>

<style>
	.video-frame {
		position: relative;
		aspect-ratio: 16 / 9;
		width: 100%;
	}
	.video-frame iframe {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		border: 0;
	}
</style>
