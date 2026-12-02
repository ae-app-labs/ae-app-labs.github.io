<script>
	import Icon from './Icon.svelte';
	import { featuredProjects } from '#lib/data/index.js';
</script>

<section class="section">
	<div id="featuredProjects" class="container projects">
		<h2 class="is-size-1 is-family-secondary">Featured Projects</h2>

		<div class="columns">
			{#each featuredProjects as project (project.id)}
				<div class="column is-half">
					<div class="card has-background-info is-shadowless is-slightly-rounded">
						<div class="card-image grow-effect">
							<figure class="image p-0 m-0">
								<img src={project.featuredImage} alt="{project.title} screenshot" loading="lazy" decoding="async" />
							</figure>
						</div>
						<div class="card-content">
							<div class="content">
								<h3 class="is-size-3 mb-4">{project.title}</h3>
								<p class="is-size-6">
									{#each project.tags as tag (tag.id ?? tag.name)}
										<span class="tag {tag.className} is-rounded mr-2">{tag.name}</span>
									{/each}
								</p>
								<p class="is-size-5">
									{@html project.description}
								</p>
								<p>
									{#each project.buttons as button (button.id ?? button.target)}
										{#if button.isPrimary}
											<a class="button is-success has-text-black mr-2 mt-2" href={button.target}>{button.text}</a>
										{:else}
											<a class="button is-outlined is-success mr-2 mt-2" href={button.target}>{button.text}</a>
										{/if}
									{/each}
								</p>
							</div>
						</div>
					</div>
				</div>
			{/each}
		</div>

		<a href="/projects" class="is-uppercase is-link">
			All Projects <Icon name="arrow-right" />
		</a>
	</div>
</section>
