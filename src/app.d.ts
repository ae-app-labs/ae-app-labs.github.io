// See https://svelte.dev/docs/kit/types#app.d.ts

declare module 'svelte/elements' {
	interface HTMLAttributes<T> {
		/** Consent category read by the TermsFeed cookie consent script (see src/app.html). */
		'cookie-consent'?: 'strictly-necessary' | 'functionality' | 'tracking' | 'targeting';
	}
}

export {};
