<script>
	let { projectData } = $props();
</script>

<div class="card box has-background-info ae-card">
	<div class="content">
		<div class="media mb-0">
			<div class="media-left">
				<figure class="image is-64x64">
					<img src={projectData.icon} alt="" width="64" height="64" loading="lazy" decoding="async" />
				</figure>
			</div>
			<div class="media-content my-2">
				<h3 class="title is-size-4 is-size-5-mobile">{projectData.title}</h3>
				{#if projectData.tags.length > 0}
					<p class="subtitle is-6">
						{#each projectData.tags as tag (tag.id)}
							<span class="tag {tag.className} is-rounded mr-2 mt-2">{tag.name}</span>
						{/each}
					</p>
				{/if}
			</div>
		</div>
		<div class="content project-desc my-4 is-size-5">
			{@html projectData.description}
		</div>
		<div class="is-right">
			{#each projectData.buttons as button (button.id)}
				{#if button.isPrimary}
					<a class="button is-primary is-small mr-2" href={button.target}>{button.text}</a>
				{:else}
					<a class="button is-link is-outlined is-small mr-2" href={button.target}>{button.text}</a>
				{/if}
			{/each}
		</div>
	</div>
</div>
