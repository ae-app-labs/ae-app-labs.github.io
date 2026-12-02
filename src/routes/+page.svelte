<script>
	import ContactForm from '#lib/components/ContactForm.svelte';
	import SocialLinks from '#lib/components/SocialLinks.svelte';
	import TutorialsSection from '#lib/components/TutorialsSection.svelte';
	import RecentWorkSection from '#lib/components/RecentWorkSection.svelte';
	import CaseStudiesSection from '#lib/components/CaseStudiesSection.svelte';
	import FeaturedProjects from '#lib/components/FeaturedProjects.svelte';
	import Services from '#lib/components/Services.svelte';
	import LandingHero from '#lib/components/LandingHero.svelte';
	import DesignReviewSection from '#lib/components/DesignReviewSection.svelte';
	import SeoMetaTags from '#lib/components/SEOMetaTags.svelte';
	import { fade } from 'svelte/transition';
</script>

<SeoMetaTags
	title="Let's learn, design and build together."
	description="ae app labs is an indie studio for learning and freelance development: tutorials, courses, UI/UX design and web and mobile development."
	image="/img/site/banner_ae.png"
	imageAlt="ae app labs banner"
/>

<div transition:fade|global>
	<LandingHero />

	<Services />

	<FeaturedProjects />

	<RecentWorkSection />

	<DesignReviewSection />

	<CaseStudiesSection />

	<TutorialsSection />

	<SocialLinks />

	<ContactForm />
</div>
