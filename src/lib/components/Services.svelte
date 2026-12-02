<script>
    import Icon from './Icon.svelte';
    import { reveal } from '#lib/actions/reveal.js';

    const steps = [
        { title: 'Discover', text: 'We learn about your goals, users and constraints, and agree on scope.' },
        { title: 'Design', text: 'Wireframes, then visual design and an interactive prototype to review.' },
        { title: 'Build', text: 'Development for web or mobile, shared early and often.' },
        { title: 'Launch & support', text: 'Release, hand-over and help with what comes next.' }
    ];
</script>

<section id="services" class="section py-6" aria-labelledby="services-title">
    <div class="container">
        <div class="columns is-vcentered pt-2 pb-6">
            <div class="column is-half-desktop is-12-tablet service-content">
                <div class="section-intro" use:reveal>
                    <p class="eyebrow">Work with us</p>
                    <h2 id="services-title" class="is-size-2 is-family-secondary">Services</h2>
                    <p class="is-size-5 mt-3">We are an indie design studio. We design and build websites and apps, review existing designs, and consult on web and mobile projects of any size.</p>
                </div>
            </div>
            <div class="column is-half-desktop is-12-mobile">
                <div class="columns">
                    <div class="column is-half service-tile">
                        <svg width="152" height="82" viewBox="0 0 152 82">
                            <g id="service_ui_ux" transform="translate(-214 -870)">
                              <g id="icon_uiux" transform="translate(214 870)">
                                <circle id="Ellipse_1" data-name="Ellipse 1" cx="41" cy="41" r="41" transform="translate(0)" fill="#f3d55f"/>
                                <ellipse id="Ellipse_2" data-name="Ellipse 2" cx="40.5" cy="41" rx="40.5" ry="41" transform="translate(71)" fill="#9090ff"/>
                                <path id="Path_5" data-name="Path 5" d="M395.769,888.879s-16.451,18.454.278,42.324a35.368,35.368,0,0,0,8.009-21.8A29.5,29.5,0,0,0,395.769,888.879Z" transform="translate(-319.455 -868.68)" fill="#1fa591"/>
                                <text id="UI" transform="translate(40 55)" fill="#fff" font-size="42" font-family="Poppins-Bold, Poppins" font-weight="700"><tspan x="-21" y="0">UI</tspan></text>
                                <text id="UX" transform="translate(114 55)" fill="#fff" font-size="42" font-family="Poppins-Bold, Poppins" font-weight="700"><tspan x="-29.82" y="0">UX</tspan></text>
                              </g>
                            </g>
                          </svg>
                          
                        <p>UI/UX Design</p>
                    </div>
                    <div class="column is-half service-tile service-tile-mobile">
                        <svg height="82.037" viewBox="0 0 130.031 82.037">
                            <g transform="translate(-202.459 -867)">
                              <g transform="translate(202.459 867)">
                                <g fill="#1fa591" stroke="#1fa591" stroke-width="2">
                                  <rect width="130.031" height="82.037" rx="10" stroke="none"/>
                                  <rect x="1" y="1" width="128.031" height="80.037" rx="9" fill="none"/>
                                </g>
                                <g transform="translate(72.502 31.926)">
                                  <path d="M0,0,12.792,12.792,25.584,0" transform="translate(12.792) rotate(90)" fill="none" stroke="#9090ff" stroke-width="4"/>
                                  <path d="M0,12.792,12.792,0,25.584,12.792" transform="translate(34.675) rotate(90)" fill="none" stroke="#9090ff" stroke-width="4"/>
                                </g>
                                <line y1="0.084" x2="129.156" transform="translate(0.279 14.705)" fill="none" stroke="#9090ff" stroke-width="2"/>
                                <g transform="translate(6.139 4.465)" fill="#f3d55f" stroke="#f3d55f" stroke-width="2">
                                  <circle cx="3.627" cy="3.627" r="3.627" stroke="none"/>
                                  <circle cx="3.627" cy="3.627" r="2.627" fill="none"/>
                                </g>
                                <g transform="translate(15.626 4.465)" fill="#f3d55f" stroke="#f3d55f" stroke-width="2">
                                  <circle cx="3.627" cy="3.627" r="3.627" stroke="none"/>
                                  <circle cx="3.627" cy="3.627" r="2.627" fill="none"/>
                                </g>
                                <g transform="translate(25.113 4.465)" fill="#f3d55f" stroke="#f3d55f" stroke-width="2">
                                  <circle cx="3.627" cy="3.627" r="3.627" stroke="none"/>
                                  <circle cx="3.627" cy="3.627" r="2.627" fill="none"/>
                                </g>
                              </g>
                            </g>
                          </svg>
                          
                        <p>Web Design &amp; Dev</p>
                    </div>
                </div>
                <div class="columns">
                    <div class="column is-half service-tile">
                        <svg width="123.749" height="78.073" viewBox="0 0 123.749 78.073">
                            <g transform="translate(-199.459 -870)">
                              <rect width="123.749" height="78.073" rx="10" transform="translate(199.459 870)" fill="#1fa591"/>
                              <g transform="translate(281.058 893.843) rotate(90)" fill="#f3d55f">
                                <path d="M 27.02596664428711 27.48837471008301 L 3.361407518386841 27.48837471008301 C 2.827317476272583 27.48837471008301 2.345417499542236 27.21435546875 2.072327375411987 26.7553653717041 C 1.799227476119995 26.2963752746582 1.788317441940308 25.74211502075195 2.043127536773682 25.27273559570312 L 13.87540721893311 3.476435422897339 C 14.14202785491943 2.985285520553589 14.63483715057373 2.692065477371216 15.19368743896484 2.692065477371216 C 15.75252723693848 2.692065477371216 16.24534797668457 2.985285520553589 16.51196670532227 3.476435422897339 L 28.34424781799316 25.27273559570312 C 28.59905815124512 25.74211502075195 28.58814811706543 26.2963752746582 28.31504821777344 26.7553653717041 C 28.04195785522461 27.21435546875 27.56005668640137 27.48837471008301 27.02596664428711 27.48837471008301 Z" stroke="none"/>
                                <path d="M 15.19368743896484 3.192054748535156 C 15.0147876739502 3.192054748535156 14.57103729248047 3.243005752563477 14.31482696533203 3.7149658203125 L 2.482547760009766 25.51127624511719 C 2.237697601318359 25.96232604980469 2.414596557617188 26.3527660369873 2.502017974853516 26.49969482421875 C 2.589437484741211 26.64662551879883 2.848186492919922 26.98837471008301 3.361408233642578 26.98837471008301 L 27.02596664428711 26.98837471008301 C 27.53918838500977 26.98837471008301 27.79793739318848 26.64662551879883 27.88535690307617 26.49969482421875 C 27.9727783203125 26.3527660369873 28.14967727661133 25.96232604980469 27.90482711791992 25.51127624511719 L 16.07254791259766 3.714975357055664 C 15.81633758544922 3.243005752563477 15.37258720397949 3.192054748535156 15.19368743896484 3.192054748535156 M 15.19368362426758 2.192060470581055 C 15.8832950592041 2.192060470581055 16.57290649414062 2.540664672851562 16.95139694213867 3.237874984741211 L 28.78367805480957 25.0341854095459 C 29.50711822509766 26.36683654785156 28.54231643676758 27.98837471008301 27.02596664428711 27.98837471008301 L 3.361408233642578 27.98837471008301 C 1.845056533813477 27.98837471008301 0.8802566528320312 26.36683654785156 1.603696823120117 25.0341854095459 L 13.43597793579102 3.237874984741211 C 13.81446266174316 2.540664672851562 14.50407218933105 2.192060470581055 15.19368362426758 2.192060470581055 Z" stroke="none" fill="#f3d55f"/>
                              </g>
                            </g>
                          </svg>
                        <p>Research &amp; Tutorials</p>                          
                    </div>
                    <div class="column is-half service-tile service-tile-mobile">
                        <svg width="58.443" height="104.562" viewBox="0 0 58.443 104.562">
                            <g transform="translate(-250.778 -859)">
                              <g transform="translate(-269.222 -27)">
                                <path d="M5.566,0H52.877c3.074,0,5.566,3.185,5.566,7.113V97.449c0,3.928-2.492,7.113-5.566,7.113H5.566C2.492,104.562,0,101.377,0,97.449V7.113C0,3.185,2.492,0,5.566,0Z" transform="translate(520 886)" fill="#1fa591"/>
                                <g transform="translate(544.896 977.047)" fill="#f3d55f" stroke="#f3d55f" stroke-width="2">
                                  <circle cx="4.623" cy="4.623" r="4.623" stroke="none"/>
                                  <circle cx="4.623" cy="4.623" r="3.623" fill="none"/>
                                </g>
                                <g transform="translate(547.088 928.93)">
                                  <path d="M0,0,9.351,9.351,18.7,0" transform="translate(9.351) rotate(90)" fill="none" stroke="#9090ff" stroke-width="4"/>
                                  <path d="M0,9.351,9.351,0,18.7,9.351" transform="translate(25.348) rotate(90)" fill="none" stroke="#9090ff" stroke-width="4"/>
                                </g>
                              </g>
                            </g>
                          </svg>
                        <p>Mobile Design &amp; Dev</p>                          
                    </div>    

                </div> <!-- End Columns -->

               <div class="columns">
                <div class="column is-half service-tile">
                    <svg width="91" height="91" viewBox="0 0 91 91">
                        <path d="M86.864,33.091H80.607a36.912,36.912,0,0,0-1.51-3.639l4.426-4.426a4.136,4.136,0,0,0,0-5.85l-11.7-11.7a4.136,4.136,0,0,0-5.85,0L61.548,11.9a37.083,37.083,0,0,0-3.639-1.51V4.136A4.136,4.136,0,0,0,53.773,0H37.227a4.136,4.136,0,0,0-4.136,4.136v6.257a37.009,37.009,0,0,0-3.639,1.51L25.026,7.477a4.136,4.136,0,0,0-5.85,0l-11.7,11.7a4.136,4.136,0,0,0,0,5.849L11.9,29.452a37.071,37.071,0,0,0-1.51,3.639H4.136A4.136,4.136,0,0,0,0,37.227V53.772a4.136,4.136,0,0,0,4.136,4.136h6.257a37.042,37.042,0,0,0,1.51,3.639L7.477,65.974a4.136,4.136,0,0,0,0,5.849l11.7,11.7a4.136,4.136,0,0,0,5.85,0L29.453,79.1a37.006,37.006,0,0,0,3.638,1.51v6.257A4.136,4.136,0,0,0,37.227,91H53.773a4.136,4.136,0,0,0,4.136-4.136V80.607a37.055,37.055,0,0,0,3.639-1.51l4.426,4.426a4.137,4.137,0,0,0,5.85,0l11.7-11.7a4.136,4.136,0,0,0,0-5.85L79.1,61.548a36.934,36.934,0,0,0,1.51-3.639h6.256A4.136,4.136,0,0,0,91,53.772V37.227A4.136,4.136,0,0,0,86.864,33.091ZM82.727,49.636H77.548a4.136,4.136,0,0,0-4.006,3.106,28.729,28.729,0,0,1-3.1,7.462,4.136,4.136,0,0,0,.636,5.029L74.749,68.9l-5.85,5.85-3.666-3.666a4.137,4.137,0,0,0-5.029-.636,28.757,28.757,0,0,1-7.463,3.1,4.137,4.137,0,0,0-3.105,4.006v5.179H41.364V77.548a4.136,4.136,0,0,0-3.105-4.006,28.769,28.769,0,0,1-7.462-3.1,4.136,4.136,0,0,0-5.029.636L22.1,74.749l-5.85-5.85,3.666-3.666a4.136,4.136,0,0,0,.636-5.029,28.765,28.765,0,0,1-3.1-7.463,4.136,4.136,0,0,0-4.006-3.105H8.273V41.364h5.179a4.136,4.136,0,0,0,4.006-3.105,28.769,28.769,0,0,1,3.1-7.463,4.136,4.136,0,0,0-.636-5.029L16.251,22.1l5.85-5.85,3.666,3.666a4.137,4.137,0,0,0,5.029.636,28.759,28.759,0,0,1,7.462-3.1,4.136,4.136,0,0,0,3.105-4.006V8.273h8.273v5.179a4.136,4.136,0,0,0,3.105,4.006,28.757,28.757,0,0,1,7.463,3.1,4.137,4.137,0,0,0,5.029-.636L68.9,16.251l5.85,5.85-3.666,3.666a4.136,4.136,0,0,0-.636,5.029,28.735,28.735,0,0,1,3.1,7.462,4.137,4.137,0,0,0,4.006,3.106h5.179Z" fill="#1fa591"/>
                        <path d="M17.028,17.649a6.444,6.444,0,0,0,6.264-6.574A6.444,6.444,0,0,0,17.028,4.5a6.444,6.444,0,0,0-6.264,6.574A6.444,6.444,0,0,0,17.028,17.649Zm0,3.287c-4.15,0-12.528,2.219-12.528,6.574V30.8H29.556V27.51C29.556,23.155,21.177,20.936,17.028,20.936Z" transform="translate(28.472 27.851)" fill="#f3d55f"/>
                      </svg>
                    <p>Technology Consulting</p>
                </div>
                <div class="column is-half service-tile">
                  <svg width="68.25" height="91" viewBox="0 0 68.25 91">
                    <g transform="translate(-1458.278 -594)">
                      <path d="M59.719,11.375H45.5a11.375,11.375,0,0,0-22.75,0H8.531A8.533,8.533,0,0,0,0,19.906V82.469A8.533,8.533,0,0,0,8.531,91H59.719a8.533,8.533,0,0,0,8.531-8.531V19.906A8.533,8.533,0,0,0,59.719,11.375ZM17.063,75.359a4.266,4.266,0,1,1,4.266-4.266A4.255,4.255,0,0,1,17.063,75.359Zm0-17.063a4.266,4.266,0,1,1,4.266-4.266A4.255,4.255,0,0,1,17.063,58.3Zm0-17.062a4.266,4.266,0,1,1,4.266-4.266A4.255,4.255,0,0,1,17.063,41.234ZM34.125,7.109a4.266,4.266,0,1,1-4.266,4.266A4.255,4.255,0,0,1,34.125,7.109Zm22.75,65.406a1.426,1.426,0,0,1-1.422,1.422H29.859a1.426,1.426,0,0,1-1.422-1.422V69.672a1.426,1.426,0,0,1,1.422-1.422H55.453a1.426,1.426,0,0,1,1.422,1.422Zm0-17.063a1.426,1.426,0,0,1-1.422,1.422H29.859a1.426,1.426,0,0,1-1.422-1.422V52.609a1.426,1.426,0,0,1,1.422-1.422H55.453a1.426,1.426,0,0,1,1.422,1.422Zm0-17.062a1.426,1.426,0,0,1-1.422,1.422H29.859a1.426,1.426,0,0,1-1.422-1.422V35.547a1.426,1.426,0,0,1,1.422-1.422H55.453a1.426,1.426,0,0,1,1.422,1.422Z" transform="translate(1458.278 594)" fill="#1fa591"/>
                      <path d="M19.234.01a19.234,19.234,0,1,0,0,38.467,19.01,19.01,0,0,0,9.122-2.253,5.5,5.5,0,0,0,.714.714l5.5,5.5a5.605,5.605,0,1,0,7.913-7.913l-5.5-5.5a5.5,5.5,0,0,0-.879-.714,18.975,18.975,0,0,0,2.418-9.122A19.255,19.255,0,0,0,19.289-.045Zm0,5.5A13.673,13.673,0,0,1,32.972,19.244,13.78,13.78,0,0,1,29.345,28.7l-.165.165a5.5,5.5,0,0,0-.714.714,13.751,13.751,0,0,1-9.287,3.462,13.738,13.738,0,1,1,0-27.477Z" transform="translate(1482.168 640.684)" fill="#f3d55f"/>
                    </g>
                  </svg>
                  
                  <p>Design Reviews</p>
                </div>
               </div>

            </div>
        </div>

        <h3 class="process-title">How a project works</h3>
        <ol class="process" use:reveal={{ children: true }}>
            {#each steps as step, index (step.title)}
                <li class="process-step">
                    <span class="process-number" aria-hidden="true">{index + 1}</span>
                    <h4 class="process-step-title">{step.title}</h4>
                    <p>{step.text}</p>
                </li>
            {/each}
        </ol>

        <div class="review-offer" use:reveal>
            <div>
                <h3 class="review-offer-title">Not sure where to start?</h3>
                <p>Send us a design or a live page for a free UI/UX review. We'll point out what works and what we'd improve.</p>
            </div>
            <a class="button is-link is-medium" href="/about#review-form">Get a free design review <Icon name="arrow-right" class="ml-2" /></a>
        </div>
    </div>
</section>

<style>
    .process-title {
        font-size: 1rem;
        font-weight: 700;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--c-text-muted);
        margin: var(--space-4) 0;
    }
    .process {
        display: grid;
        gap: var(--space-4);
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
        list-style: none;
        margin: 0;
        padding: 0;
    }
    .process-step {
        padding: var(--space-6);
        border-radius: var(--radius);
        background: var(--c-surface);
    }
    .process-step p {
        color: var(--c-text-muted);
    }
    .process-number {
        display: inline-grid;
        place-items: center;
        width: 2rem;
        height: 2rem;
        border-radius: 50%;
        background: var(--c-mint);
        color: var(--c-bg);
        font-weight: 700;
        margin-bottom: var(--space-3);
    }
    .process-step-title {
        font-weight: 700;
        font-size: 1.125rem;
        margin-bottom: var(--space-1);
    }
    .review-offer {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-4) var(--space-8);
        margin-top: var(--space-8);
        padding: var(--space-6) var(--space-8);
        border-radius: var(--radius-l);
        border: 1px solid rgb(45 226 199 / 0.4);
        background: linear-gradient(120deg, rgb(21 111 98 / 0.55), rgb(27 67 83 / 0.55));
    }
    .review-offer p {
        color: var(--c-text-muted);
        max-width: 38rem;
    }
    .review-offer-title {
        font-size: 1.375rem;
        font-weight: 700;
    }
</style>
