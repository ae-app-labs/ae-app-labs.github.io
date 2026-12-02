<script>
    import Icon from './Icon.svelte';

    /** @type {HTMLElement | undefined} */
    let hero = $state();
    let offscreen = $state(false);

    // Pause the looping wave animation while the hero is scrolled out of view
    $effect(() => {
        if (!hero || typeof IntersectionObserver === 'undefined') return;
        const observer = new IntersectionObserver(([entry]) => (offscreen = !entry.isIntersecting));
        observer.observe(hero);
        return () => observer.disconnect();
    });
</script>

<section class="landing-hero waves-wrapper is-medium m-0 py-0" class:is-offscreen={offscreen} bind:this={hero}>
    <div class="waves-layer" aria-hidden="true">
        <svg width="1919" height="510" viewBox="0 0 1919 491" preserveAspectRatio="xMinYMin meet" class="is-hidden-mobile">
            <g transform="translate(12)">
              <g transform="translate(-12)">
                <path id="Path_114" class="wave" style="animation-duration:14s" d="M0,409.187l45.843-7.853c45.843-8.06,137.528-23.766,228.787-33.892,91.472-9.92,182.3-14.053,273.777-14.673,91.259-.827,182.945,2.067,274.2,11.366a2039.523,2039.523,0,0,1,273.777,47.119c91.259,22.113,182.945,50.218,274.2,66.545,91.472,16.12,182.3,20.253,273.777-3.513,91.259-23.766,182.945-75.431,228.787-101.263L1919,347.189V0H0Z" fill="#2de2c7"/>
                <path id="Path_115" class="wave" style="animation-duration:12s" d="M0,393.954l45.843-22.045c45.843-22.249,137.528-66.339,228.787-85.118,91.472-18.779,182.3-11.839,273.777-7.552,91.259,4.491,182.945,6.532,274.2,11.023,91.472,4.287,182.3,11.227,273.777,24.7,91.259,13.676,182.945,34.088,274.2,34.088,91.472,0,182.3-20.412,273.777-32.047,91.259-11.431,182.945-14.289,228.787-15.513L1919,300.058V0H0Z" fill="#28cbb3"/>
                <path id="Path_116" class="wave" style="animation-duration:10s" d="M0,269.471l45.843,9.656c45.843,9.881,137.528,29.193,228.787,41.993a1779.252,1779.252,0,0,0,273.777,17.291c91.259-1.572,182.945-10.554,274.2-17.291,91.472-6.737,182.3-11.228,273.777-18.638,91.259-7.635,182.945-17.965,274.2-27.4,91.472-9.431,182.3-17.516,273.777-27.621,91.259-10.105,182.945-22.231,228.787-28.07L1919,213.331V0H0Z" fill="#24b49f"/>
                <path id="Path_117" class="wave" style="animation-duration:8s" d="M0,179.734l45.843-2.683c45.843-2.683,137.528-8.048,228.787-3.487,91.472,4.292,182.3,18.778,273.777,21.461,91.259,2.683,182.945-6.438,274.2-4.024,91.472,2.146,182.3,15.559,273.777,33.8,91.259,18.51,182.945,41.58,274.2,38.9,91.472-2.683,182.3-31.118,273.777-37.556,91.259-6.17,182.945,9.926,228.787,17.973L1919,252.165V0H0Z" fill="#1f9e8b"/>
                <path id="topWave" d="M0,96.887,45.843,101.1c45.843,4.212,137.528,12.637,228.787,8.846,91.472-4,182.3-20.009,273.777-21.062,91.259-1.053,182.945,12.848,274.2,14.744,91.472,1.685,182.3-8.846,273.777-17.271,91.259-8.425,182.945-14.744,274.2-19.588,91.472-5.055,182.3-8.425,273.777-9.478,91.259-1.053,182.945.211,228.787,1.053l45.843.632V0H0Z" fill="#156f62"/>
              </g>
            </g>
          </svg>          
    </div>
    <div class="content-layer container hero-content">
        <h1 class="hero-title is-family-secondary">Let's learn, design and build together.</h1>
        <p class="hero-lead">
            ae app labs is an indie studio. Learn web and backend development with free tutorials and hands-on courses,
            or bring us in to design and build your next website or app.
        </p>

        <div class="hero-paths">
            <div class="hero-path">
                <h2 class="hero-path-title">Learn</h2>
                <p>Video tutorials and guided Java &amp; Spring Boot courses.</p>
                <div class="buttons">
                    <a class="button is-link" href="/courses">Browse courses <Icon name="arrow-right" class="ml-2" /></a>
                    <a class="button is-link is-outlined" href="/tutorials">Tutorials</a>
                </div>
            </div>
            <div class="hero-path">
                <h2 class="hero-path-title">Work with us</h2>
                <p>UI/UX design, web &amp; mobile development and consulting.</p>
                <div class="buttons">
                    <a class="button is-link" href="#contact">Start a project <Icon name="arrow-right" class="ml-2" /></a>
                    <a class="button is-link is-outlined" href="#work">Our work</a>
                </div>
            </div>
        </div>
    </div>
</section>

<style>
    .hero-content {
        padding: clamp(1.5rem, 1rem + 3vw, 4rem) 1rem clamp(2rem, 1rem + 4vw, 5rem);
    }
    .hero-title {
        font-size: clamp(2.25rem, 1.4rem + 3.6vw, 4.5rem);
        line-height: 1.1;
        max-width: 16ch;
        text-wrap: balance;
    }
    .hero-lead {
        margin-top: var(--space-4);
        max-width: 42rem;
        font-size: clamp(1rem, 0.95rem + 0.35vw, 1.25rem);
        color: var(--c-text);
    }
    .hero-paths {
        display: grid;
        gap: var(--space-4);
        margin-top: clamp(1.25rem, 1rem + 1.5vw, 2.5rem);
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
        max-width: 52rem;
    }
    .hero-path {
        padding: var(--space-4) var(--space-6) var(--space-2);
        border-radius: var(--radius);
        background: rgb(10 30 38 / 0.72);
        border: 1px solid rgb(255 255 255 / 0.12);
        backdrop-filter: blur(6px);
        transition: border-color var(--dur) var(--ease-out), transform var(--dur) var(--ease-out);
    }
    .hero-path:hover {
        border-color: var(--c-mint);
        transform: translateY(-2px);
    }
    .hero-path p {
        color: var(--c-text-muted);
        margin-bottom: var(--space-3);
    }
    .hero-path-title {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--c-mint);
    }
    @media (max-width: 480px) {
        .hero-path {
            padding: var(--space-3) var(--space-4) 0;
        }
        .hero-path p {
            font-size: 0.95rem;
            margin-bottom: var(--space-2);
        }
        .hero-path .button {
            font-size: 0.9rem;
        }
    }
    @media (prefers-reduced-motion: reduce) {
        .hero-path:hover {
            transform: none;
        }
    }
</style>
