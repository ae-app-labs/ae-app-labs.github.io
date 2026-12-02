<script>
	import SeoMetaTags from '#lib/components/SEOMetaTags.svelte';
	import Card from '#lib/components/Card.svelte';
	import { courses } from '#lib/data/index.js';
	import { reveal } from '#lib/actions/reveal.js';
</script>

<SeoMetaTags
	title="Courses"
	description="Hands-on Java, Spring Boot and microservices courses with guided learning paths and real-world projects."
/>

<section class="section">
	<div class="container">
		<div class="section-intro">
			<p class="eyebrow">Learn</p>
			<h1 class="is-size-2 is-family-secondary">Courses</h1>
			<p class="is-size-5 mt-3">
				Learn in-demand backend skills through hands-on projects and guided learning paths, from Java fundamentals
				to Spring Boot and microservices.
			</p>
		</div>

		<div class="ae-grid" use:reveal={{ children: true }}>
			{#each courses as course (course.slug)}
				<Card
					href="/courses/{course.slug}"
					headingLevel={2}
					title={course.title}
					text={course.shortDescription}
					tags={course.tags}
					facts={[course.duration, course.level, course.format]}
					action="View course"
					transitionName="course-title-{course.slug}"
				/>
			{/each}
		</div>
	</div>
</section>
