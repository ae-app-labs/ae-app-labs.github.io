<script>
    import { slide } from 'svelte/transition';
    import { cubicOut } from 'svelte/easing';

    let { title = '', id = '', children } = $props();
    let open = $state(false);
    const contentId = $derived((id || title.replace(/\W+/g, '-').toLowerCase()) + '-content');
    const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function toggle() {
        open = !open;
    }
</script>

<div class="accordion-item" id={id}>
    <button class="accordion-title button is-primary is-dark is-large" onclick={toggle} aria-expanded={open} aria-controls={contentId}>
        <span class="is-size-4">{title}</span>
        <span class="accordion-arrow" aria-hidden="true">
            <span class="arrow-circle" class:is-open={open}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M6 8L10 12L14 8" stroke="#eee" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </span>
        </span>
    </button>
    {#if open}
        <div class="accordion-content" id={contentId} transition:slide={{ duration: reduceMotion ? 0 : 280, easing: cubicOut }}>
            {@render children?.()}
        </div>
    {/if}
</div>

<style>
.accordion-title {
    width: 100%;
    border: none;
    padding: 1.4em 1.1em;
    cursor: pointer;
    outline: none;
    display: flex !important;
    align-items: center;
    justify-content: space-between;
}
.accordion-arrow {
    margin-left: 1em;
    display: flex;
    align-items: center;
}
.arrow-circle {
    transition: transform 250ms cubic-bezier(0.2, 0.8, 0.2, 1);
    display: flex;
    align-items: center;
    justify-content: center;
    background: #0a5046;
    border-radius: 50%;
    width: 36px;
    height: 36px;
}
.accordion-content {
    margin-top: 0px;
}
.accordion-item {
    margin-bottom: 1em;
    border-radius: 4px;
    overflow: hidden;
}
.arrow-circle.is-open {
    transform: rotate(180deg);
}
@media (prefers-reduced-motion: reduce) {
    .arrow-circle {
        transition: none;
    }
}
</style>