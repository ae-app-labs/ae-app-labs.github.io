<script>
	import Icon from '#lib/components/Icon.svelte';
	import ContactForm from '#lib/components/ContactForm.svelte';
	import Card from '#lib/components/Card.svelte';
	import { designConcepts } from '#lib/data/index.js';
    import ReviewSubmitForm from '#lib/components/ReviewSubmitForm.svelte';
	import SeoMetaTags from '#lib/components/SEOMetaTags.svelte';
</script>

<SeoMetaTags title="About" description="ae app labs is an independent design studio focused on UI/UX research, web and app development, tutorials and courses." image="/img/site/banner_ae.webp" imageAlt="ae app labs banner" />

<div>
	<img src="/img/site/banner_ae.webp" alt="ae app labs banner" />
</div>

<section class="section section-about" id="section-about" >
	<div class="container">
		
		<div class="columns">
			<div class="column is-12">
				<h1 class="is-size-2 is-family-secondary mb-4">Formed in 2005 as a personal project and now an independent design studio, ae app labs focuses on UI/UX research, web and app development.</h1><br />
			</div>
		</div>

		<div class="has-background-grey-darker p-4">
			<div class="is-size-2 is-family-secondary mt-4 mb-2">
				What we can do for you
			</div>
			<div class="columns about-services mb-4">
				<div class="column is-6">
					<h4 class="is-size-3">Design and Build your website</h4>
					<h4 class="is-size-3">Build a digital product</h4>
					<h4 class="is-size-3">Technical Consultation for any project</h4>
				</div>
				<div class="column is-6">
					<h4 class="is-size-3">Design mobile application</h4>
					<h4 class="is-size-3">User Experience Consultation</h4>
					<h4 class="is-size-3">Graphics and Design</h4>
					<h4 class="is-size-3">Free Design Reviews</h4>
				</div>
			</div>
			
		</div>
		
		<ReviewSubmitForm />
		
		<div class="is-size-2 is-family-secondary mt-4 mb-2">
			Some of our work
		</div>
		
		<div class="ae-grid mb-6">
			{#each designConcepts as concept (concept.href)}
				<Card {...concept} tags={['UI concept']} external action="View concept" />
			{/each}
		</div>

		<div class="columns">
			<div class="column is-6">
				<h4 class="is-size-3">Explore more of our design work</h4>
				<ul class="mt-2 mb-4">
					<li>
						<a href="https://www.uplabs.com/aeapplabs" class="is-link has-text-white" target="_blank" rel="noreferrer">
							<span><Icon name="external-link" class="has-text-white pr-2" /></span>
							Uplabs</a>
					</li>
					<li>
						<a href="https://instagram.com/AeAppLabs" class="is-link has-text-white" target="_blank" rel="noreferrer">
							<span><Icon name="external-link" class="has-text-white pr-2" /></span>
							Instagram</a>
					</li>
					<li>
						<a href="https://www.behance.net/midhunharikumar" class="is-link has-text-white" target="_blank" rel="noreferrer">
							<span><Icon name="external-link" class="has-text-white pr-2" /></span>
							Behance</a>
					</li>
				</ul>
			
			</div>
			<div class="column is-6">
				<h4 class="is-size-3">Apps &amp; Research projects</h4>
				<p>Educational and Research projects are available under AeAppLabs with open source licenses at 
					<br/>
					<a href="https://github.com/ae-app-labs" class="is-link has-text-white mt-2" target="_blank" rel="noreferrer">
					<span><Icon name="external-link" class="has-text-white pr-2" /></span>
					https://github.com/ae-app-labs</a>
				</p>
			</div>
		</div>

	</div>
</section>

<ContactForm />