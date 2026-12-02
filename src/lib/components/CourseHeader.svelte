<script>
	import Icon from './Icon.svelte';
	import SeoMetaTags from './SEOMetaTags.svelte';
	import { SITE_URL, SITE_NAME } from '#lib/data/site.js';

	/** Summary at the top of a course page: facts, outcomes and the enquiry call to action. */
	let { course } = $props();

	const structuredData = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'Course',
			name: course.title,
			description: course.shortDescription,
			url: `${SITE_URL}/courses/${course.slug}`,
			provider: { '@type': 'Organization', name: SITE_NAME, sameAs: SITE_URL },
			hasCourseInstance: {
				'@type': 'CourseInstance',
				courseMode: 'online',
				courseWorkload: course.duration
			}
		}).replace(/</g, '\\u003c')
	);
</script>

<SeoMetaTags sectionName="Courses" title={course.title} description={course.shortDescription} />

<svelte:head>
	{@html `<script type="application/ld+json">${structuredData}</script>`}
</svelte:head>

<section class="section-header banner-bg course-header">
	<div class="container py-6">
		<p class="eyebrow">Course</p>
		<h1 class="is-size-2 is-family-secondary" style:view-transition-name="course-title-{course.slug}">{course.title}</h1>
		<p class="is-size-5 mt-3 course-lead">{course.shortDescription}</p>

		<dl class="course-facts">
			<div><dt>Duration</dt><dd>{course.duration}</dd></div>
			<div><dt>Level</dt><dd>{course.level}</dd></div>
			<div><dt>Format</dt><dd>{course.format}</dd></div>
		</dl>

		<div class="tags mt-4">
			{#each course.tags as tag (tag)}
				<span class="tag is-rounded is-link">{tag}</span>
			{/each}
		</div>
	</div>
</section>

<section class="section pb-0">
	<div class="container">
		<div class="columns">
			<div class="column is-8">
				<h2 class="is-size-4 has-text-weight-bold mb-3">What you'll be able to do</h2>
				<ul class="outcomes">
					{#each course.outcomes as outcome (outcome)}
						<li>{outcome}</li>
					{/each}
				</ul>
				<p class="mt-4"><span class="has-text-weight-bold">Before you start:</span> {course.prerequisites}</p>
			</div>
		</div>
	</div>
</section>

<!-- Stays in view while reading the syllabus -->
<div class="enquire-bar">
	<span class="enquire-text">Interested in <strong>{course.title}</strong>?</span>
	<a class="button is-link" href="#enquire">Enquire about this course <Icon name="arrow-right" class="ml-2" /></a>
</div>

<style>
	.course-header .eyebrow {
		color: var(--c-mint);
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		font-size: 0.85rem;
		margin-bottom: var(--space-2);
	}
	.course-lead {
		max-width: 44rem;
	}
	.course-facts {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-4);
		margin-top: var(--space-6);
	}
	.course-facts div {
		padding: var(--space-3) var(--space-4);
		border-radius: var(--radius);
		background: rgb(10 30 38 / 0.6);
		min-width: 9rem;
	}
	.course-facts dt {
		font-size: 0.8rem;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--c-text-muted);
	}
	.course-facts dd {
		font-weight: 700;
		margin: 0;
	}
	.outcomes {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: var(--space-2);
	}
	.outcomes li {
		position: relative;
		padding-left: 1.75rem;
	}
	.outcomes li::before {
		content: '';
		position: absolute;
		left: 0.2rem;
		top: 0.45em;
		width: 0.55rem;
		height: 0.9rem;
		border: solid var(--c-mint);
		border-width: 0 3px 3px 0;
		transform: rotate(45deg);
	}
	.enquire-bar {
		position: sticky;
		top: 0;
		z-index: 20;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2) var(--space-4);
		margin-top: var(--space-6);
		padding: var(--space-3) max(1rem, calc((100% - 1152px) / 2));
		background: rgb(21 111 98 / 0.96);
		backdrop-filter: blur(6px);
		box-shadow: 0 6px 18px -10px rgb(0 0 0 / 0.6);
	}
	@media (max-width: 480px) {
		.enquire-text {
			display: none;
		}
		.enquire-bar .button {
			width: 100%;
		}
	}
</style>
