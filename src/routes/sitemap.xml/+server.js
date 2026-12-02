// Generated at build time from the route files, so new pages are listed automatically.
import { SITE_URL } from '#lib/data/site.js';
import { privacyPolicies } from '#lib/data/index.js';

export const prerender = true;

const pageFiles = Object.keys(import.meta.glob('/src/routes/**/+page.svelte'));

const staticPaths = pageFiles
	.map((file) => file.replace('/src/routes', '').replace(/\/\+page\.svelte$/, '') || '/')
	.filter((path) => !path.includes('['));

const dynamicPaths = privacyPolicies.map((policy) => `/privacy-policy/${policy.slug}`);

export function GET() {
	const urls = [...staticPaths, ...dynamicPaths]
		.sort()
		.map((path) => `\t<url><loc>${SITE_URL}${path === '/' ? '' : path}</loc></url>`)
		.join('\n');

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
