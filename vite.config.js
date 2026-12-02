import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-static';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		// SvelteKit 3 takes its configuration here; svelte.config.js is no longer read.
		sveltekit({
			adapter: adapter({ pages: 'build', assets: 'build', fallback: '404.html' })
		})
	],
	css: {
		preprocessorOptions: {
			scss: {
				// Bulma 0.9 is written with Sass @import and global functions; hide warnings from it.
				quietDeps: true,
				silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'slash-div']
			}
		}
	}
});
