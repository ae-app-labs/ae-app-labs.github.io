# Site Modernization: Analysis and Plan

| | |
|---|---|
| **Site** | https://ae-app-labs.github.io |
| **Branch** | `design-2027` |
| **Date** | December 2026 |
| **Status** | Phases 1 and 2 done (commit `53a942c`); Phase 3 done on `design-2027`, a few items deferred |

## 1. Purpose

The site is the organization page for ae app labs, an indie studio pitched as a place for **learning**
(tutorials and courses) and **freelance development** (UI/UX design, web and mobile development,
consulting and design reviews).

This document records:

- what a review of the SvelteKit codebase found,
- what has already been fixed, and where,
- what is still open, and the plan for the next phase.

## 2. Stack snapshot

| Area | Before | After Phases 1–2 |
|---|---|---|
| Framework | SvelteKit 3.2, Svelte 5, Vite 8 (current versions, but code written in the Svelte 4 style) | Same versions; code uses Svelte 5 runes |
| SvelteKit config | `svelte.config.js` (no longer read by Kit 3, so the build failed) | `vite.config.js` via `sveltekit({ adapter })` |
| Library imports | `$lib/...` (removed in Kit 3) | `#lib/...` via `package.json` `imports` |
| CSS | Bulma 0.9.4, compiled by hand into `static/css/main.css` (300 KB) | Bulma 0.9.4, compiled by Vite from `src/styles/` |
| Icons | Font Awesome kit script, gated on cookie consent | Inline SVG `Icon` component (Lucide-style UI icons, Simple Icons brands) |
| Carousel | Glider.js, loaded twice (vendor copy and CDN) | CSS scroll-snap, no dependency |
| Images | 29 MB of PNG/JPEG, no lazy loading | WebP copies (27.7 MB → 2.5 MB), lazy loading below the fold |
| Deployment | `npm run build` + `site_build.cmd`, build output committed to `docs/` | GitHub Actions workflow (`.github/workflows/deploy.yml`); `docs/` flow still works until Pages is switched over |

## 3. Issues found and how they were fixed

Status key: ✅ fixed · ⚠️ partly fixed or needs an action outside the code · ⏳ planned

### 3.1 Build

| # | Issue | Impact | Fix | Status |
|---|---|---|---|---|
| B1 | Kit 3 no longer reads `svelte.config.js`; the build failed with `config_file_unsupported` | `main` could not be built after the Dependabot bump to `@sveltejs/kit` 3.2.0. The live site was an older build in `docs/` | Config moved into `vite.config.js`; `svelte.config.js` deleted | ✅ |
| B2 | Kit 3 removed the `$lib` alias (`module_removed_lib`) | Every import of shared code failed | `"imports": { "#lib/*": "./src/lib/*" }` in `package.json`; all imports switched to `#lib/...` | ✅ |
| B3 | Endpoints don't inherit the layout's `prerender` | `/privacy-policy/<slug>.json` files were not written to the build | `export const prerender = true` on the endpoint, with `entries()` | ✅ |
| B4 | The deployed site crashes while starting up its JavaScript: the Navbar reads `$page.url.pathname` from the old `$app/stores` and throws `Cannot read properties of undefined (reading 'pathname')` | On the live site no component start-up code runs: the case studies carousel (Glider) is never created, so its cards stack vertically; the mobile menu doesn't open; the contact form can't send | The Navbar uses `$app/state`; the carousel is plain CSS scroll-snap and works even without JavaScript. The fix reaches the live site once this branch is deployed | ✅ (in branch) |

### 3.2 Bugs

| # | Issue | Impact | Fix | Files | Status |
|---|---|---|---|---|---|
| F1 | `.reverse()` reversed the shared data array in place | Tutorial and case study order flipped on every render or navigation | Data module returns reordered copies (`newestFirst`); components never mutate data | `src/lib/data/index.js` | ✅ |
| F2 | Form state lived in `<script context="module">` | Not reactive in Svelte 5; state was shared between page visits | Component state uses `$state` | `ContactForm.svelte`, `ReviewSubmitForm.svelte` | ✅ |
| F3 | Forms showed "sent" before the request finished, with no error handling | A failed send looked like a success to the visitor | `idle / sending / sent / error` states, a disabled button while sending, an error message | same | ✅ |
| F4 | The submit button's click handler ran even when the form was invalid | Empty submissions could be sent | Uses the form's `onsubmit`, which only fires after the browser's validation passes | same | ✅ |
| F5 | The payload was encoded with `encodeURI` | Messages containing `&`, `#` or `+` were cut off | Encoded with `URLSearchParams` in a shared helper | `src/lib/contact.js` | ✅ |
| F6 | Form data is sent as a GET query string | Names, emails and messages end up in URLs and server logs | Needs a `doPost` handler in the Google Apps Script relay; the client change is then one line | `src/lib/contact.js` | ⚠️ |
| F7 | The review form's checkbox used `bind:value` | "Contact me" was always sent as `false` | `bind:checked` | `ReviewSubmitForm.svelte` | ✅ |
| F8 | Labels' `for` attributes didn't match any input `id` | Screen readers couldn't link labels to fields | Unique ids, `autocomplete` hints | both forms | ✅ |
| F9 | The navbar burger toggled classes with `querySelector` | The menu stayed open after navigating; it wasn't a real button | `$state` + `<button aria-expanded aria-controls>`; closes on navigation and on Escape | `Navbar.svelte` | ✅ |
| F10 | The hero buttons used `onclick="javascipt:scrollToSection(...)"` (typo) and a global helper | Fragile, and couldn't be used from the keyboard as links | Anchor links + CSS `scroll-behavior` and `scroll-margin-top` | `LandingHero.svelte`, `custom.scss` | ✅ |
| F11 | `og:*` tags used `name=`; `og:url` was a relative path | Facebook and LinkedIn previews were unreliable | `SEOMetaTags` writes `property=` tags, absolute URLs, a canonical link and titles shaped like "Page \| Section \| ae app labs" | `SEOMetaTags.svelte` | ✅ |
| F12 | The static `sitemap.xml` left out the courses | Courses weren't listed for search engines | Generated at build time from the route files and the policy data | `src/routes/sitemap.xml/+server.js` | ✅ |
| F13 | Unknown privacy-policy slugs returned `undefined` and then redirected | Broken pages didn't return a 404 | `error(404)` from both the page load and the JSON endpoint | `privacy-policy/[slug]*` | ✅ |
| F14 | The contact form's 1919px wave SVG (hidden with `visibility`) and Bulma's negative column margins | The page scrolled sideways on phones (the page was 1919px wide) | `overflow-x: clip` on the decorative sections; a gutter on `.social-links` | `custom.scss` | ✅ |
| F15 | The footer said © 2023, and "Cookie Preferences" was `href="#"` | Out of date, and an invalid link | The year is set at build time; a `<button>` with the id the consent script expects | `Footer.svelte` | ✅ |
| F16 | Every section title was an `<h1>`; alt text read "Placeholder", "Bannner" or "Banner" | Poor heading order for screen readers and search; meaningless alt text | One `<h1>` per page, `<h2>`/`<h3>` below it; descriptive or empty (decorative) alt text | many | ✅ |
| F17 | No skip link, no visible focus style, and animations ignored "reduce motion" | Accessibility gaps | Skip link, `:focus-visible` outline, `prefers-reduced-motion` media query | `+layout.svelte`, `custom.scss` | ✅ |

### 3.3 Modernization

| # | Change | Why | Files |
|---|---|---|---|
| M1 | Migrated to Svelte 5 runes: `$props`, `$state`, `$derived`, snippets instead of `<slot>`, `onclick`, `$app/state` | Current syntax; removes the deprecated patterns | all components and routes |
| M2 | Replaced the readable stores with plain data exports | The data is static and prerendered, so stores added nothing | `src/lib/data/index.js` (`store.js` deleted) |
| M3 | Moved the shared navigation and social links into one module | They were duplicated in the Navbar and the Footer | `src/lib/data/site.js` |
| M4 | Inline `Icon` component | Icons no longer depend on a third-party script; less JavaScript | `src/lib/components/Icon.svelte`, `src/lib/icons/brand-icons.js` |
| M5 | CSS scroll-snap carousel | Removes Glider, its double load and the 1-second start-up timer; the layout no longer depends on JavaScript running (see B4) | `CaseStudiesSection.svelte` |
| M6 | Sass compiled by Vite | No manual `css-build` step; hashed file names replace the hard-coded `?t=` cache-buster | `src/styles/`, `vite.config.js` |
| M7 | `npm run optimize-images` | WebP copies capped at 1920px wide; references in `src` updated; originals kept for social previews | `scripts/optimize-images.mjs` |
| M8 | Lazy loading and `decoding="async"` on images below the fold; YouTube player loads only on click | Faster first load | case study pages, `EmbedVideoCard.svelte` |
| M9 | GitHub Pages deploy workflow | Replaces the Windows-only script and the committed build output | `.github/workflows/deploy.yml` |
| M10 | Google Fonts loaded with `<link>` + `preconnect` instead of a CSS `@import` | Fonts no longer wait for the CSS to load first | `src/app.html` |
| M11 | PR CI: `npm run check` (`svelte-check` with JS type checking, failing on warnings) and `npm run build` on every pull request into `main` | A dependency bump that breaks the build (like B1/B2) now fails its own PR, including Dependabot's | `.github/workflows/ci.yml`, `jsconfig.json`, `src/app.d.ts` |

## 4. Verification

These checks ran on a production build served with `vite preview`:

- The build passes with no Svelte compiler or accessibility warnings.
- The output contains every page, `404.html`, `sitemap.xml` (20 URLs) and all six `privacy-policy/*.json` files.
- On the home page, the "See Projects" anchor scrolls to the section and stops just below the navbar.
- No images fail to load. The carousel scrolls, and its buttons are disabled at each end.
- The carousel shows one row of cards at 375px, 768px and 1280px wide, including after client-side navigation back to the home page. Arrow buttons appear for mouse and trackpad users at any width; touch users swipe.
- Tutorial order stays the same through a Home → Tutorials → Home navigation cycle.
- At phone width (375px) the page no longer scrolls sideways. The menu opens, closes after navigating, and sets `aria-expanded` correctly.
- A tutorial's iframe is created only after clicking play.
- On the About page, both forms fail validation when empty, and every label points at an existing input.
- The course accordion expands, and `aria-controls` points at an existing element.
- The 404 page returns HTTP 404 and shows the navigation links.

**Not verified:** an actual form submission to the mail relay. It would send a real message, so it should be
tested by hand after deployment.

## 5. Open items that need an owner action

| # | Item | Owner | Notes |
|---|---|---|---|
| O1 | Switch Settings → Pages → Build and deployment → Source to **GitHub Actions** | Repo admin | Required for `deploy.yml` to publish |
| O2 | After the first Actions deploy succeeds, delete `docs/`, `site_build.cmd` and the `*-docs` / `*-export` npm scripts | Dev | Removes about 30 MB of committed build output |
| O3 | Add `doPost` to the Apps Script relay, then switch `sendMessage` to a POST body | Dev | Closes F6. Use `Content-Type: text/plain` to avoid a CORS preflight |
| O4 | Send one test message from each form on the deployed site | Owner | See section 4 |
| O5 | Review cookie consent: the banner uses *implied* consent with tracking enabled on page load | Owner | Likely non-compliant for EU visitors. Consider opt-in for analytics, and a smaller banner |
| O6 | Optionally prune the original PNG/JPEG files that nothing references any more | Dev | Check for external hotlinks first (store listings, social posts) |
| O7 | Make the **Check and build** CI check required for `main` (Settings → Rules → Rulesets, or Settings → Branches) | Repo admin | Without this, a failing check warns but doesn't block merging |

## 6. Plan

### Phase 1: Bug fixes ✅
Done in `53a942c`; see section 3.2.

### Phase 2: Platform modernization ✅
Done in `53a942c`; see sections 3.1 and 3.3.

### Phase 3: UX and positioning ✅ (a few items deferred)

**Goal:** a visitor understands within five seconds that they can either *learn* here or *hire* the studio, and
each of those paths leads to a clear action.

#### 3a. Messaging and information architecture
- [x] Hero rewritten around two paths, **Learn** (Browse courses, Tutorials) and **Work with us** (Start a project, Our work).
- [x] Home page restructured: Hero → Courses and tutorials (`LearnSection`) → Selected work (`WorkSection`: case studies, featured projects and design concepts in one carousel) → Services and process (with the free design review offer) → Contact.
- [x] Social-links grid removed from the home page (the footer and navbar keep the links).
- [ ] Proof section (testimonials, client logos, stats): deferred until there is real content.
- [ ] Review the About page intro and the remaining meta descriptions against the new pitch.

#### 3b. Visual system
- [x] Design tokens (color, spacing, radius, motion) as CSS custom properties in `src/styles/ui.scss`.
- [x] Fluid type scale with `clamp()` on Bulma's `$size-1` to `$size-5`.
- [x] One card component (`Card.svelte`) for courses, tutorials, case studies, projects and concepts on the Home, Courses, Case Studies and About pages. The Projects page keeps its Bulma card but shares the hover treatment.
- [ ] Bulma 1.x upgrade: deferred; the tokens sit alongside Bulma 0.9 for now.
- [ ] Formal contrast audit (yellow on teal, muted text on dark blue).

#### 3c. Courses as a product
- [x] Course cards show a short summary plus duration, level and format, with an "Enquire" call to action (no prices).
- [x] Course pages start with `CourseHeader`: facts, outcomes, prerequisites, and a sticky **Enquire** bar that jumps to a contact form pre-set to that course.
- [x] `Course` JSON-LD structured data.
- [x] Courses teaser on the home page.

#### 3d. Freelance conversion
- [x] Services section with a four-step process and the design review offer.
- [x] Contact form has a "What do you need?" select (design / web / mobile / consulting / course / other), added to the subject and message.
- [ ] Case studies: a short outcome line per card (needs copy from the owner).

#### 3e. Content hygiene
- [x] Card dates use `<time datetime>`.
- [ ] Data-driven templates or mdsvex for the case study and course pages: deferred.
- [ ] Decide what to do with `StyleGuide.svelte`.

#### 3f. Micro-animations
- [x] Page transitions with the View Transitions API (`onNavigate` in `+layout.svelte`); case study and course titles morph from their card into the page heading.
- [x] Scroll reveal (`src/lib/actions/reveal.js`): only content below the fold, children staggered, nothing hidden without JavaScript.
- [x] Card hover lift and image zoom, arrow nudge on links, button press, navbar underline, accordion slide with a rotating arrow, and an animated check mark once a message is sent.
- [x] Hero waves pause when the hero is off screen.
- [x] Everything respects `prefers-reduced-motion`. The old `fadeInUp`/stagger classes and `transition:fade|global` were removed.

**Acceptance criteria for Phase 3**
- [x] On a 375px-wide phone, the hero shows both paths and their buttons without scrolling (the last button ends at about 580px of 812px).
- [ ] Lighthouse on Home and one course page (Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO 100): not run yet.
- [x] No horizontal scrolling at 375px or 1280px (checked in the preview; 320px and 1920px not checked).
- [x] Every course page has a single primary call to action (Enquire).

### Phase 4: Operations (afterwards)
- [ ] Complete O1–O7.
- [x] Add `svelte-check` and a build check to CI for pull requests, so a dependency bump that breaks the build (like B1/B2) fails the Dependabot PR instead of reaching `main` (M11).
- [ ] Optionally add Playwright smoke tests (navigation, mobile menu, forms with the relay mocked).

## 7. Key files

| Purpose | Path |
|---|---|
| SvelteKit and Vite config | `vite.config.js` |
| Site constants, nav and social links | `src/lib/data/site.js` |
| Content data (projects, tutorials, courses, case studies, policies) | `src/lib/data/` |
| Form submission helper | `src/lib/contact.js` |
| Icons | `src/lib/components/Icon.svelte`, `src/lib/icons/brand-icons.js` |
| SEO tags | `src/lib/components/SEOMetaTags.svelte` |
| Global styles | `src/styles/main.scss`, `src/styles/custom.scss` |
| Sitemap | `src/routes/sitemap.xml/+server.js` |
| Image optimization | `scripts/optimize-images.mjs` |
| Deployment | `.github/workflows/deploy.yml` |
