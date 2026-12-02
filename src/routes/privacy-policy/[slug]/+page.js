import { error } from '@sveltejs/kit';
import { findPrivacyPolicy, privacyPolicies } from '#lib/data/index.js';

/** Prerender one page per app policy. */
export const entries = () => privacyPolicies.map((policy) => ({ slug: policy.slug }));

export const load = ({ params }) => {
	const policy = findPrivacyPolicy(params.slug);
	if (!policy) {
		error(404, 'Privacy policy not found');
	}
	return { policy };
};
