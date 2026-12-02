<script>
	import Icon from './Icon.svelte';
</script>

<div class="py-2  has-background-grey-darker">
    <div class="section">
        <div class="is-size-2 is-family-secondary mb-6">Style Guide</div>
        <div class="subtitle is-uppercase">Colors</div>
        <div class="columns">
            <div class="column is-2">
                <div class="box has-background-primary">
                    <p>#156f62</p>
                    <p class="is-uppercase">Primary Dark</p>
                </div>
            </div>
            <div class="column is-2">
                <div class="box has-background-success has-text-black">
                    <p>#48c78e</p>
                    <p class="is-uppercase">Primary Light</p>
                </div>
            </div>
            <div class="column is-2">
                <div class="box has-background-link has-text-black">
                    <p>#e2e41d</p>
                    <p class="is-uppercase">Accent</p>
                </div>
            </div>
            <div class="column is-2">
                <div class="box has-background-info">
                    <p>#1B4353</p>
                    <p class="is-uppercase">Card BG</p>
                </div>
            </div>
        </div>
    </div>

    <div class="section">
        <div class="subtitle is-uppercase">Typography</div>
        <p class="is-size-1 is-family-secondary">Headings - Playfair Display 4.5 rem</p>
        <p class="title mt-4">Title - Lato 3 rem</p>
        <p class="subtitle mt-4 is-uppercase">Subtitle - Lato 1.25 rem</p>
        <p class="is-size-5 pr-6">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Obcaecati, amet magni! Repellat voluptate commodi, praesentium labore nesciunt provident similique. Provident nulla soluta ut possimus, tenetur eaque tempore quasi? Laborum, qui?
        </p>
    </div>

    <div class="section">
        <div class="subtitle is-uppercase">Buttons, Links & Tags</div>
        <div class="columns">
            <div class="column is-4">
                <button class="button is-link is-medium btn btn-hover-effect p-2 m-2 stagger1" style="transform: translate(0px, 0px); opacity: 1;">Primary Button</button>

                <button class="button is-link is-medium btn btn-hover-effect p-2 m-2 is-outlined" style="transform: translate(0px, 0px); opacity: 1;">Outlined</button>
                <br/>
                <button class="button is-success has-text-black p-2 m-2"><span>Secondary Button</span></button>
                <button class="button is-success is-outlined has-text-error p-2 m-2"><span>Outlined</span></button>

                <p class="is-size-6 mt-2">
                    The main buttons are with the accent color and also have an outlined variation. <br/>
                    And the secondary buttons, are smaller, in Primary light color and also have an outlined version.
                </p>
            </div>
            <div class="column is-1">
                &nbsp;
            </div>
            <div class="column is-3">
                <p class="my-2">
                    <!-- svelte-ignore a11y_missing_attribute -->
                    <a class="is-link">Page Link</a>
                </p>
                <p class="my-2">
                    <!-- svelte-ignore a11y_missing_attribute -->
                    <a class="is-link">
                    Read Article <Icon name="arrow-right" class="ml-2" /></a>
                </p>
                <p class="my-2">
                    <!-- svelte-ignore a11y_missing_attribute -->
                    <a class="has-text-white mt-2">
                        <span><Icon name="external-link" class="has-text-white pr-2" /></span>
                        External Link
                    </a>
                </p>
            </div>
            <div class="column is-4">
                <p class="is-size-4 stagger2 mt-4 tag is-link is-rounded">Large Tag</p>
                <br/>
                <p class="is-medium mt-4 tag is-link is-rounded">Medium Tag</p>
                <p class="subtitle is-6 mt-2">
                    <span class="tag is-primary is-rounded mr-2 mt-2">Tag One</span>
                    <span class="tag is-danger is-rounded mr-2 mt-2">Tag Two</span>
                    <span class="tag is-success is-rounded mr-2 mt-2">Tag Three</span>
                </p>
                <p class="is-size-6 mt-2">
                    Tags display additional information and can come in different sizes. They have rounded corners to distinguish from the buttons which can be interacted with.
                </p>
            </div>
        </div>
    </div>

</div>