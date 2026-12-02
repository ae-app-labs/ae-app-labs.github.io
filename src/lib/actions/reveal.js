// Fades elements in as they scroll into view.
//
//   <section use:reveal>                        reveal the element itself
//   <div use:reveal={{ children: true }}>       reveal each child, staggered
//
// Elements that are already on screen when the page loads are left alone, so
// the first paint is never hidden, and nothing is hidden without JavaScript.

const STAGGER_MS = 60;
const MAX_STAGGER_MS = 360;

/**
 * @param {HTMLElement} node
 * @param {{ children?: boolean }} [options]
 */
export function reveal(node, options = {}) {
	if (typeof IntersectionObserver === 'undefined') return;
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	const targets = options.children ? [...node.children] : [node];
	const below = targets.filter((el) => el.getBoundingClientRect().top > window.innerHeight);
	if (below.length === 0) return;

	below.forEach((el, index) => {
		el.classList.add('reveal-pending');
		if (options.children) {
			/** @type {HTMLElement} */ (el).style.setProperty(
				'--reveal-delay',
				`${Math.min(index * STAGGER_MS, MAX_STAGGER_MS)}ms`
			);
		}
	});

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				entry.target.classList.add('reveal-in');
				entry.target.classList.remove('reveal-pending');
				observer.unobserve(entry.target);
			}
		},
		{ rootMargin: '0px 0px -10% 0px' }
	);
	below.forEach((el) => observer.observe(el));

	return {
		destroy() {
			observer.disconnect();
		}
	};
}
