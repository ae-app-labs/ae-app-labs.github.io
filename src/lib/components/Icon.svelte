<script>
	import { brandIcons } from '#lib/icons/brand-icons.js';

	/**
	 * Inline SVG icon. UI icons are Lucide-style strokes; brand icons come from simple-icons.
	 * Decorative by default (aria-hidden). Pass `label` when the icon is the only content of a control.
	 * @type {{ name: string, size?: number | string, label?: string, class?: string }}
	 */
	let { name, size = '1em', label, class: className = '' } = $props();

	/** @type {Record<string, string>} */
	const uiIcons = {
		'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
		'chevron-left': '<path d="m15 18-6-6 6-6"/>',
		'chevron-right': '<path d="m9 18 6-6-6-6"/>',
		'external-link':
			'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
		link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
		user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
		mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>'
	};

	const brandPath = $derived(brandIcons[name]);
</script>

<svg
	class="icon-svg icon-{name} {className}"
	width={size}
	height={size}
	viewBox="0 0 24 24"
	role={label ? 'img' : undefined}
	aria-label={label}
	aria-hidden={label ? undefined : 'true'}
	fill={brandPath ? 'currentColor' : 'none'}
	stroke={brandPath ? 'none' : 'currentColor'}
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	focusable="false"
>
	{#if brandPath}
		<path d={brandPath} />
	{:else}
		{@html uiIcons[name] ?? ''}
	{/if}
</svg>

<style>
	.icon-svg {
		display: inline-block;
		vertical-align: -0.125em;
		flex-shrink: 0;
	}
</style>
