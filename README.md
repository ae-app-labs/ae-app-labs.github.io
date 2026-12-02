# ae-app-labs.github.io
Organization page for ae app labs.

v3 of the site is built with SvelteKit and Bulma, and prerendered to static HTML.

## Deployed at
https://ae-app-labs.github.io

## Third Party Libraries and Frameworks
- [Svelte](https://svelte.dev)
- [SvelteKit](https://svelte.dev/docs/kit)
- [Bulma](https://bulma.io/)
- Brand icons from [Simple Icons](https://simpleicons.org/) (CC0)

## Development
Requires Node 22.17 or newer.

1. Clone the repository
2. Run `npm install`
3. Start the dev server with `npm run dev`
4. `npm run build` writes the static site to `build/`; `npm run preview` serves it locally
5. `npm run check` runs `svelte-check`, the same check CI runs on pull requests

Notes:
- SvelteKit is configured in `vite.config.js` (SvelteKit 3 no longer reads `svelte.config.js`).
- Library imports use `#lib/...` (mapped in `package.json` under `imports`).
- Global styles live in `src/styles/` and are compiled by Vite. Bulma variables are set in `main.scss`.
- Site content (projects, tutorials, courses, case studies, privacy policies) lives in `src/lib/data/`.
- The sitemap is generated at build time from the routes (`src/routes/sitemap.xml/+server.js`).

## Images
Add images under `static/img/`, then run `npm run optimize-images`. It creates resized WebP copies
and updates references in `src/` to use them. Originals are kept for social previews.

## CI
`.github/workflows/ci.yml` runs `npm run check` and `npm run build` on every pull request into `main`,
including Dependabot's. Make its **Check and build** check required in the branch rules so failures block merging.

## Deployment
Pushes to `main` are built and published by `.github/workflows/deploy.yml`.
This needs **Settings → Pages → Build and deployment → Source** set to **GitHub Actions**.

The old flow (`site_build.cmd` / `npm run update-docs`, which commits the build into `docs/`) still works
while the Pages source is "Deploy from a branch". Once the Actions source is enabled, the `docs/` folder
and those scripts can be deleted.
