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
