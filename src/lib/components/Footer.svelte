<script>
	import Icon from './Icon.svelte';
	import { navLinks, socialLinks } from '#lib/data/site.js';

	const year = new Date().getFullYear();
	const footerLinks = [{ href: '/', label: 'Home' }, ...navLinks, { href: '/privacy-policy', label: 'Privacy Policy' }];
</script>

<footer class="footer has-background-primary py-4">
	<div id="footer_bg_graphic" class="bg-graphic is-hidden-mobile" aria-hidden="true">
		<svg width="254.853" height="140.007" viewBox="0 0 254.853 140.007">
			<g transform="translate(-832.074 -2107.496)">
				<rect width="99" height="99" transform="translate(960.5 2107.496) rotate(45)" fill="#F3D55F" />
				<rect width="59" height="61" transform="translate(1045.207 2135.073) rotate(45)" fill="#2de2c7" />
				<rect width="59" height="61" transform="translate(875.207 2135.073) rotate(45)" fill="#2de2c7" />
			</g>
		</svg>
	</div>
	<div class="container">
		<div class="columns is-vcentered">
			<div class="column is-one-quarter footer-logo" aria-hidden="true">
				<svg width="200" height="120" viewBox="0 0 209.313 131.46">
					<g transform="translate(-504.327 -2063.881)">
						<path d="M72.4,164.685s69.683-51.825,88.36,29.4c5.864,25.5-1.8,58.854-36.674,68.33-43.769,5.688-46.853-48.027-46.853-48.027l83.527-18.247" transform="translate(437 1924)" fill="none" stroke="#fff" stroke-linejoin="round" stroke-width="17" />
						<path d="M90.146,95s-69.683,50.16-88.36-28.452C-4.078,41.859,3.585,9.579,38.46.408,82.229-5.1,85.313,46.892,85.313,46.892L1.786,64.553" transform="translate(618.528 2075.318)" fill="none" stroke="#fff" stroke-linejoin="round" stroke-width="17" />
					</g>
				</svg>
			</div>

			<div class="column is-half"></div>

			<div class="column is-one-quarter">
				<nav aria-label="Footer">
					<ul>
						{#each footerLinks as link (link.href)}
							<li class="pt-1"><a class="is-link" href={link.href}>{link.label}</a></li>
						{/each}
						<li class="pt-1">
							<!-- The cookie consent script binds to this id -->
							<button type="button" class="link-button is-link" id="open_preferences_center">Cookie Preferences</button>
						</li>
					</ul>
				</nav>
				<div class="buttons mt-5">
					{#each socialLinks as link (link.icon)}
						<a class="button is-primary" href={link.href} target="_blank" rel="noreferrer" title={link.label}>
							<Icon name={link.icon} label={link.label} />
						</a>
					{/each}
				</div>
			</div>
		</div>
		<div class="has-text-light py-3">&copy; {year} ae app labs | All rights reserved</div>
	</div>
</footer>
