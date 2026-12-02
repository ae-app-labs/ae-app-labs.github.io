<script>
	import Icon from './Icon.svelte';
	import { tutorials } from '#lib/data/index.js';

	const latestTutorials = tutorials.slice(0, 3);
</script>

<section class="section">
	<div class="container py-6 tutorials">
		<h2 class="is-size-1 is-family-secondary">Video Tutorials</h2>
		<div class="columns">
			{#each latestTutorials as tutorial (tutorial.id)}
				<div class="card mb-4 mx-4">
					<div class="card-content has-background-info">
						<div class="grow-effect">
							<a href={tutorial.videoUrl} target="_blank" rel="noreferrer" tabindex="-1" aria-hidden="true">
								<figure class="image">
									<img src={tutorial.coverImage} alt="" loading="lazy" decoding="async" />
								</figure>
							</a>
						</div>
						<h3 class="is-size-5 mt-4">
							<a href={tutorial.videoUrl} target="_blank" class="has-text-white" rel="noreferrer">
								{tutorial.title}
							</a>
						</h3>

						<div class="columns mt-2">
							<div class="column is-two-thirds">
								<p class="is-size-6">{tutorial.videoLength} / English</p>
							</div>
							<div class="column is-one-third has-text-right">
								<span class="tag is-link is-medium is-rounded">FREE</span>
							</div>
						</div>
					</div>
				</div>
			{/each}
		</div>

		<a href="/tutorials" class="is-uppercase is-link">
			All Tutorials <Icon name="arrow-right" />
		</a>
	</div>
</section>
