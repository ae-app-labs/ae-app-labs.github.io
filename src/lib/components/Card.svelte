<script>
	import Icon from './Icon.svelte';
	import { isoDate } from '#lib/format.js';

	/**
	 * One card style for courses, tutorials, projects and case studies.
	 * The whole card is clickable through its title link.
	 *
	 * @type {{
	 *   href: string,
	 *   title: string,
	 *   text?: string,
	 *   image?: string,
	 *   tags?: string[],
	 *   date?: string,
	 *   facts?: string[],
	 *   action?: string,
	 *   external?: boolean,
	 *   headingLevel?: 2 | 3,
	 *   transitionName?: string
	 * }}
	 */
	let {
		href,
		title,
		text = '',
		image = '',
		tags = [],
		date = '',
		facts = [],
		action = 'Read more',
		external = false,
		headingLevel = 3,
		transitionName = ''
	} = $props();
</script>

<article class="ae-card">
	{#if image}
		<div class="ae-card-media">
			<img src={image} alt="" loading="lazy" decoding="async" />
		</div>
	{/if}
	<div class="ae-card-body">
		{#if tags.length || date}
			<div class="ae-card-meta">
				{#each tags as tag (tag)}
					<span class="tag is-link is-rounded">{tag}</span>
				{/each}
				{#if date}
					<time datetime={isoDate(date)}>{date}</time>
				{/if}
			</div>
		{/if}

		<svelte:element
			this={headingLevel === 2 ? 'h2' : 'h3'}
			class="ae-card-title"
			style:view-transition-name={transitionName || undefined}
		>
			<a
				class="ae-card-link"
				{href}
				target={external ? '_blank' : undefined}
				rel={external ? 'noreferrer' : undefined}>{title}</a
			>
		</svelte:element>

		{#if text}
			<p class="ae-card-text">{text}</p>
		{/if}

		{#if facts.length}
			<ul class="ae-card-facts">
				{#each facts as fact (fact)}
					<li>{fact}</li>
				{/each}
			</ul>
		{/if}

		<span class="ae-card-action" aria-hidden="true">
			{action}
			<Icon name={external ? 'external-link' : 'arrow-right'} class="ml-1" />
		</span>
	</div>
</article>
