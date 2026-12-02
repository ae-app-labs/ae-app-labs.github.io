// Published as /privacy-policy/<slug>.json for the apps that read their policy from the site.
import { error, json } from '@sveltejs/kit';
import { findPrivacyPolicy, privacyPolicies } from '#lib/data/index.js';

export const prerender = true;
export const entries = () => privacyPolicies.map((policy) => ({ slug: policy.slug }));

export function GET({ params }) {
	const post = findPrivacyPolicy(params.slug);
	if (!post) {
		error(404, 'Privacy policy not found');
	}
	return json({ post });
}
