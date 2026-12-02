<script>
	import Card from './Card.svelte';
	import Icon from './Icon.svelte';
	import { courses, tutorials } from '#lib/data/index.js';
	import { reveal } from '#lib/actions/reveal.js';

	const latestTutorials = tutorials.slice(0, 3);
</script>

<section id="learn" class="section py-6" aria-labelledby="learn-title">
	<div class="container">
		<div class="section-intro" use:reveal>
			<p class="eyebrow">Learn</p>
			<h2 id="learn-title" class="is-size-2 is-family-secondary">Courses and tutorials</h2>
			<p class="is-size-5 mt-3">
				Hands-on courses that take you from Java fundamentals to production-style Spring Boot services,
				and free video tutorials on UI design and front-end development.
			</p>
		</div>

		<h3 class="learn-subtitle">Courses</h3>
		<div class="ae-grid" use:reveal={{ children: true }}>
			{#each courses as course (course.slug)}
				<Card
					href="/courses/{course.slug}"
					title={course.title}
					text={course.shortDescription}
					tags={course.tags.slice(0, 2)}
					facts={[course.duration, course.level]}
					action="View course"
					transitionName="course-title-{course.slug}"
				/>
			{/each}
		</div>

		<h3 class="learn-subtitle mt-6">Latest free tutorials</h3>
		<div class="ae-grid" use:reveal={{ children: true }}>
			{#each latestTutorials as tutorial (tutorial.id)}
				<Card
					href={tutorial.videoUrl}
					external
					title={tutorial.title}
					image={tutorial.coverImage}
					tags={['Free']}
					facts={[tutorial.videoLength]}
					action="Watch on YouTube"
				/>
			{/each}
		</div>

		<div class="section-links">
			<a href="/courses" class="is-link is-uppercase">All courses <Icon name="arrow-right" /></a>
			<a href="/tutorials" class="is-link is-uppercase">All tutorials <Icon name="arrow-right" /></a>
		</div>
	</div>
</section>

<style>
	.learn-subtitle {
		font-size: 1rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--c-text-muted);
		margin-bottom: var(--space-4);
	}
</style>
