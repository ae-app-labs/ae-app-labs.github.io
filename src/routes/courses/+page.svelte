<script>
	import SeoMetaTags from '#lib/components/SEOMetaTags.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { courses } from '#lib/data/index.js';
	import { fade } from 'svelte/transition';
</script>

<SeoMetaTags
	title="Courses"
	description="Hands-on Java, Spring Boot and microservices courses with guided learning paths and real-world projects."
/>

<section class="section" transition:fade|global>
	<div class="container content">
		<div class="columns">
			<div class="column is-5 fadeInUp">
				<h1 class="is-size-3 is-family-secondary">Courses</h1>
				<p class="subtitle">
					Learn in-demand programming skills through hands-on projects and guided learning paths. From Java fundamentals to Spring Boot, microservices, and full-stack development, our courses equip you with the knowledge and practical experience to build real-world applications and advance your career in software development.
				</p>
			</div>
			<div class="column is-7">
				{#each courses as course (course.slug)}
					<article class="card is-shadowless is-slightly-rounded has-background-info mb-4">
						<div class="card-content">
							<div class="content">
								<div class="py-2">
									<h2 class="title is-4 is-capitalized is-subtle-link">
										<a href="/courses/{course.slug}" class="has-text-white">{course.title}</a>
									</h2>
									<p>
										<span class="tag is-primary">{course.type}</span> &middot;
										<span>{course.creationDate}</span>
									</p>
									{#each course.tags as tag (tag)}
										<span class="tag is-rounded is-link mr-1 mb-1">{tag}</span>
									{/each}
								</div>
								<p class="is-size-5">{course.shortDescription}</p>
								<p class="is-size-6">{course.longDescription}</p>
								<p>
									<a href="/courses/{course.slug}" class="is-link">
										View Course Details<span class="is-sr-only">: {course.title}</span>
										<Icon name="arrow-right" class="ml-2" />
									</a>
								</p>
							</div>
						</div>
					</article>
				{/each}
			</div>
		</div>
	</div>
</section>
