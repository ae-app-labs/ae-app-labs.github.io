<script>
	import Project from './Project.svelte';

	let { category } = $props();
</script>

<section id="projects-{category.category}" aria-labelledby="projects-{category.category}-title">
	<h2 id="projects-{category.category}-title" class="is-size-3 my-4 py-4 is-family-secondary fadeInUp">
		{category.categoryTitle}
	</h2>

	<div class="columns is-multiline">
		{#each category.projects as project (project.id)}
			<div class="column is-half">
				<Project projectData={project} />
			</div>
		{/each}
	</div>
</section>
