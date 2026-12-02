/**
 * Converts the display dates used in the data files ("25 Aug 2025") to an
 * ISO date for <time datetime>. Returns undefined when the date can't be read.
 * @param {string | undefined} display
 */
export function isoDate(display) {
	if (!display) return undefined;
	const parsed = new Date(`${display} 12:00 UTC`);
	return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString().slice(0, 10);
}
