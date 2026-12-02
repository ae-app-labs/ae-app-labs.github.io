<script>
    import Icon from './Icon.svelte';
    import { sendMessage } from '#lib/contact.js';

    /**
     * @type {{ topic?: string, subjectDetail?: string, heading?: string }}
     * topic: preselected "What do you need?" value; subjectDetail: added to the email subject (e.g. a course title).
     */
    let { topic: initialTopic = '', subjectDetail = '', heading = 'Contact us by sending a message' } = $props();

    const topics = [
        { value: 'design', label: 'UI/UX design' },
        { value: 'web', label: 'A website or web app' },
        { value: 'mobile', label: 'A mobile app' },
        { value: 'consulting', label: 'Technical consulting' },
        { value: 'course', label: 'A course' },
        { value: 'other', label: 'Something else' }
    ];

    let name = $state('');
    let email = $state('');
    let message = $state('');
    // svelte-ignore state_referenced_locally
    let topic = $state(initialTopic);
    /** @type {'idle' | 'sending' | 'sent' | 'error'} */
    let status = $state('idle');

    const topicLabel = $derived(topics.find((t) => t.value === topic)?.label ?? 'Not specified');

    // The submit event only fires once the browser's built-in validation (required, type=email) passes.
    async function handleSubmit(event) {
        event.preventDefault();
        status = 'sending';
        try {
            const about = [topicLabel, subjectDetail].filter(Boolean).join(': ');
            await sendMessage({
                name,
                email,
                subject: `aeapplabs contact form [${about}] ${email || name || '(anonymous)'}`,
                message: `What do you need: ${about}\n\n${message}`
            });
            name = '';
            email = '';
            message = '';
            status = 'sent';
        } catch (error) {
            console.error(error);
            status = 'error';
        }
    }
</script>

<div class="contact-form">
    <div class="waves-layer" aria-hidden="true">
        <svg width="1919" height="730.607" viewBox="0 0 1919 730.607">
            <path id="Path_114" data-name="Path 114" d="M0,119.382l45.843,11.459C91.686,142.6,183.371,165.52,274.63,180.3c91.472,14.475,182.3,20.506,273.777,21.411,91.259,1.206,182.945-3.016,274.2-16.586,91.472-13.57,182.3-36.489,273.777-68.756,91.259-32.267,182.945-73.279,274.2-97.1,91.472-23.522,182.3-29.553,273.777,5.126,91.259,34.68,182.945,110.07,228.787,147.765L1919,209.85V716.471H0Z" fill="#2de2c7"/>
            <path id="Path_115" data-name="Path 115" d="M0,0,45.843,34.662C91.686,69.645,183.371,138.969,274.63,168.5c91.472,29.527,182.3,18.615,273.777,11.875,91.259-7.061,182.945-10.27,274.2-17.331,91.472-6.74,182.3-17.652,273.777-38.834,91.259-21.5,182.945-53.6,274.2-53.6,91.472,0,182.3,32.095,273.777,50.388,91.259,17.973,182.945,22.466,228.787,24.392L1919,147.635v471.79H0Z" transform="translate(0 97.046)" fill="#28cbb3"/>
            <path id="Path_116" data-name="Path 116" d="M0,115.162,45.843,99.076C91.686,82.616,183.371,50.444,274.63,29.121,366.1,7.8,456.935-1.929,548.408.316c91.259,2.619,182.945,17.582,274.2,28.805,91.472,11.223,182.3,18.7,273.777,31.05,91.259,12.719,182.945,29.927,274.2,45.639,91.472,15.712,182.3,29.179,273.777,46.013,91.259,16.834,182.945,37.035,228.787,46.762l45.843,10.1V564.072H0Z" transform="translate(0 152.399)" fill="#24b49f"/>
            <path id="Path_117" data-name="Path 117" d="M0,88.688l45.843,2.826c45.843,2.826,137.528,8.479,228.787,3.674,91.472-4.522,182.3-19.784,273.777-22.61,91.259-2.826,182.945,6.783,274.2,4.239,91.472-2.261,182.3-16.392,273.777-35.611,91.259-19.5,182.945-43.807,274.2-40.981,91.472,2.826,182.3,32.785,273.777,39.568,91.259,6.5,182.945-10.457,228.787-18.936L1919,12.379V278.05H0Z" transform="translate(0 452.557)" fill="#1b8878"/>
          </svg>
    </div>

    <div id="contact" class="content-layer">
        <div class="columns is-centered">
            <div class="column is-12 py-6 is-12-mobile">
                <div class="card has-background-info is-shadowless is-rounded">
                    <div class="card-content">
                        <div class="content">
                            {#if status === 'sent'}
                                <div class="has-text-centered my-2" role="status">
                                    <svg class="sent-check" width="72" height="72" viewBox="0 0 52 52" aria-hidden="true">
                                        <circle cx="26" cy="26" r="24" />
                                        <path d="M15 27l7 7 15-15" />
                                    </svg>
                                    <p class="is-size-4">Message sent, thank you for your time!</p>
                                    <button type="button" class="button is-link is-outlined" onclick={() => (status = 'idle')}>Send another message</button>
                                </div>
                            {:else}
                                <form class="form" onsubmit={handleSubmit}>
                                    <h2 class="is-family-secondary is-size-3 has-text-centered">{heading}</h2>
                                    <p class="is-size-5">Tell us about a project, ask about a course, or send feedback. We usually reply within a few days.</p>
                                    <div class="columns">
                                        <div class="column is-half">
                                            <div class="field">
                                                <label class="label has-text-white-ter is-size-5" for="contact-topic">What do you need?</label>
                                                <div class="control">
                                                    <div class="select is-medium is-fullwidth">
                                                        <select id="contact-topic" name="topic" bind:value={topic}>
                                                            <option value="">Choose one (optional)</option>
                                                            {#each topics as option (option.value)}
                                                                <option value={option.value}>{option.label}</option>
                                                            {/each}
                                                        </select>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="field">
                                                <label class="label has-text-white-ter is-size-5" for="contact-name">Your Name</label>
                                                <div class="control has-icons-left">
                                                    <input id="contact-name" class="input is-medium has-text-dark" type="text" name="name" autocomplete="name" bind:value={name}>
                                                    <span class="icon is-small is-left has-text-dark"><Icon name="user" /></span>
                                                </div>
                                            </div>
                                            <div class="field">
                                                <label class="label has-text-white-ter is-size-5" for="contact-email">Your Email</label>
                                                <div class="control has-icons-left">
                                                    <input id="contact-email" class="input is-medium has-text-dark" type="email" name="email" autocomplete="email" bind:value={email}>
                                                    <span class="icon is-small is-left has-text-dark"><Icon name="mail" /></span>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="column is-half">
                                            <div class="field">
                                                <label class="label has-text-white-ter is-size-5" for="contact-message">Message</label>
                                                <div class="control">
                                                    <textarea id="contact-message" name="message" class="textarea is-rounded has-text-dark" required bind:value={message}></textarea>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <p>Refer to the website's <a class="is-link" href="/privacy-policy">Privacy Policy</a>.</p>
                                    {#if status === 'error'}
                                        <p class="has-text-warning has-text-centered" role="alert">
                                            Sorry, the message could not be sent. Please try again in a moment.
                                        </p>
                                    {/if}
                                    <div class="field">
                                        <div class="control has-text-centered">
                                            <button type="submit" class="button is-link is-medium my-2 btn btn-hover-effect" class:is-loading={status === 'sending'} disabled={status === 'sending'}>Send message</button>
                                        </div>
                                    </div>
                                </form>
                            {/if}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<style>
    /* Inputs use .has-text-dark; the select would otherwise inherit the page's light text color */
    .select select,
    .select option {
        color: #1b4353;
        background-color: #fff;
    }
    .sent-check {
        display: block;
        margin: 0 auto var(--space-4);
        fill: none;
        stroke-width: 3;
        stroke-linecap: round;
        stroke-linejoin: round;
    }
    .sent-check circle {
        stroke: var(--c-mint);
        stroke-dasharray: 151;
        stroke-dashoffset: 151;
        animation: draw 600ms var(--ease-out) forwards;
    }
    .sent-check path {
        stroke: var(--c-accent);
        stroke-dasharray: 36;
        stroke-dashoffset: 36;
        animation: draw 350ms var(--ease-out) 450ms forwards;
    }
    @keyframes draw {
        to {
            stroke-dashoffset: 0;
        }
    }
    @media (prefers-reduced-motion: reduce) {
        .sent-check circle,
        .sent-check path {
            stroke-dashoffset: 0;
            animation: none;
        }
    }
</style>
