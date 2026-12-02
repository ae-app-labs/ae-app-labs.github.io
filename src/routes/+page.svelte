<script>
	import LandingHero from '#lib/components/LandingHero.svelte';
	import LearnSection from '#lib/components/LearnSection.svelte';
	import WorkSection from '#lib/components/WorkSection.svelte';
	import Services from '#lib/components/Services.svelte';
	import ContactForm from '#lib/components/ContactForm.svelte';
	import SeoMetaTags from '#lib/components/SEOMetaTags.svelte';
</script>

<SeoMetaTags
	title="Let's learn, design and build together."
	description="ae app labs is an indie studio for learning and freelance development: tutorials, courses, UI/UX design and web and mobile development."
	image="/img/site/banner_ae.png"
	imageAlt="ae app labs banner"
/>

<LandingHero />

<LearnSection />

<WorkSection />

<Services />

<ContactForm />
