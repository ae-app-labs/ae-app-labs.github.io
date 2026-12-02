// Site content. Everything here is static and prerendered, so these are plain values, not stores.
// Lists are copied before reordering so the source arrays are never mutated.
import tutorialsData from './tutorials-data.js';
import caseStudiesData from './case-studies-data.js';
import privacyPolicyData from './privacy-policy-data.js';
import coursesData from './courses-data.js';
import { desktopProjectsData, webProjectsData, androidProjectsData } from './projects-data.js';

/** Source files list items oldest first; the site shows newest first. */
const newestFirst = (items) => [...items].reverse();

export const tutorials = newestFirst(tutorialsData.data);
export const caseStudies = newestFirst(caseStudiesData.data);
export const courses = coursesData.data;
export const privacyPolicies = privacyPolicyData;

/** Display order on the Projects page. */
export const projectCategories = [androidProjectsData, desktopProjectsData, webProjectsData];

export const featuredProjects = [desktopProjectsData, androidProjectsData, webProjectsData]
	.flatMap((category) => category.projects)
	.filter((project) => project.featured);

export const findPrivacyPolicy = (slug) => privacyPolicyData.find((policy) => policy.slug === slug);

export const findCourse = (slug) => coursesData.data.find((course) => course.slug === slug);

/** UI concepts published on Behance and Uplabs. */
export const designConcepts = [
	{
		title: 'Eco Website',
		text: 'Landing page concept for an environmental awareness campaign.',
		image: '/img/portfolio/web_eco_02.webp',
		href: 'https://www.behance.net/gallery/188139897/Eco-Website'
	},
	{
		title: 'Concerto',
		text: 'Web design concept for a live concert experience.',
		image: '/img/portfolio/web_concert.webp',
		href: 'https://www.behance.net/gallery/148120951/Concerto'
	},
	{
		title: 'Adventure Next',
		text: 'Landing page concept for an adventure travel brand.',
		image: '/img/portfolio/web_adventure_next.webp',
		href: 'https://www.uplabs.com/posts/adventure-next-landing-page-concept'
	}
];

const stripHtml = (html) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
const firstSentence = (text) => (text.match(/^.*?[.!?](\s|$)/)?.[0] ?? text).trim();
const isExternal = (href) => /^https?:\/\//.test(href);

/**
 * Everything shown in the home page "Selected work" carousel, as card props.
 * Case studies first (newest first), then featured projects, then design concepts.
 */
export const selectedWork = [
	...caseStudies.map((caseStudy) => ({
		key: `case-${caseStudy.slug}`,
		title: caseStudy.title,
		text: caseStudy.description,
		image: caseStudy.previewImage,
		tags: [caseStudy.type],
		date: caseStudy.creationDate,
		href: caseStudy.articleUrl,
		action: 'Read case study',
		transitionName: `case-title-${caseStudy.slug}`
	})),
	...featuredProjects.map((project) => {
		const button = project.buttons.find((b) => b.isPrimary) ?? project.buttons[0];
		return {
			key: `project-${project.id}`,
			title: project.title,
			text: firstSentence(stripHtml(project.description)),
			image: project.featuredImage,
			tags: ['Project', ...project.tags.slice(0, 1).map((tag) => tag.name)],
			href: button.target,
			external: isExternal(button.target),
			action: button.text
		};
	}),
	...designConcepts.map((concept) => ({
		key: `concept-${concept.title}`,
		...concept,
		tags: ['UI concept'],
		external: true,
		action: 'View concept'
	}))
];
