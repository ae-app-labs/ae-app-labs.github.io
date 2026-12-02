<script>
	import Icon from './Icon.svelte';
	import { sendMessage } from '#lib/contact.js';

	let name = $state('');
	let email = $state('');
	let message = $state('');
	let reviewLink = $state('');
	let contactable = $state(false);
	/** @type {'idle' | 'sending' | 'sent' | 'error'} */
	let status = $state('idle');

	// The browser validates the required URL field before the submit event fires.
	async function handleSubmit(event) {
		event.preventDefault();
		status = 'sending';
		try {
			await sendMessage({
				name,
				email,
				subject: `aeapplabs review submission from ${name || 'anonymous'} (${email || 'no email'})`,
				message: `${message} <br/> Link: ${reviewLink} <br/>Contactable: ${contactable}`
			});
			name = '';
			email = '';
			message = '';
			reviewLink = '';
			contactable = false;
			status = 'sent';
		} catch (error) {
			console.error(error);
			status = 'error';
		}
	}
</script>

<div class="review-form" id="review-form">
	<div class="content-layer">
		<div class="columns is-centered">
			<div class="column is-12 py-6 is-12-mobile">
				<div class="card has-background-info is-shadowless is-rounded">
					<div class="card-content">
						<div class="content">
							{#if status === 'sent'}
								<div class="has-text-centered my-2" role="status">
									<p class="is-size-4">Review request sent, thank you for your time!</p>
									<button type="button" class="button is-link is-outlined" onclick={() => (status = 'idle')}>Submit another design</button>
								</div>
							{:else}
								<form class="form" onsubmit={handleSubmit}>
									<h2 class="is-family-secondary is-size-2 mb-2">Submit Design for Review</h2>
									<p class="is-size-5">
										Submit a link to a design file or a webpage if you want a free UI/UX review. We will take a look and let you know if we review it.
									</p>
									<div class="columns mt-2">
										<div class="column is-half">
											<div class="field">
												<label class="label has-text-white-ter is-size-5" for="review-name">Your Name</label>
												<div class="control has-icons-left">
													<input id="review-name" class="input is-medium has-text-dark" type="text" name="name" autocomplete="name" bind:value={name} />
													<span class="icon is-small is-left has-text-dark"><Icon name="user" /></span>
												</div>
											</div>
											<div class="field">
												<label class="label has-text-white-ter is-size-5" for="review-email">Your Email</label>
												<div class="control has-icons-left">
													<input id="review-email" class="input is-medium has-text-dark" type="email" name="email" autocomplete="email" bind:value={email} />
													<span class="icon is-small is-left has-text-dark"><Icon name="mail" /></span>
												</div>
											</div>
											<div class="field is-size-5 mt-2">
												<label class="checkbox">
													<input type="checkbox" name="contactable" bind:checked={contactable} />
													I want to be contacted if this link is reviewed.
												</label>
											</div>
										</div>

										<div class="column is-half">
											<div class="field">
												<label class="label has-text-white-ter is-size-5" for="review-link">Link to design file or web page</label>
												<div class="control has-icons-left">
													<input id="review-link" class="input is-medium has-text-dark" type="url" name="link" placeholder="https://" required bind:value={reviewLink} />
													<span class="icon is-small is-left has-text-dark"><Icon name="link" /></span>
												</div>
											</div>
											<div class="field">
												<label class="label has-text-white-ter is-size-5" for="review-notes">Any Notes</label>
												<div class="control">
													<textarea id="review-notes" name="notes" class="textarea is-rounded has-text-dark" bind:value={message}></textarea>
												</div>
											</div>
										</div>
									</div>
									<p>Refer to the website's <a class="is-link" href="/privacy-policy">Privacy Policy</a>.</p>
									{#if status === 'error'}
										<p class="has-text-warning has-text-centered" role="alert">
											Sorry, the request could not be sent. Please try again in a moment.
										</p>
									{/if}
									<div class="field">
										<div class="control has-text-centered">
											<button type="submit" class="button is-link is-medium my-2 btn btn-hover-effect" class:is-loading={status === 'sending'} disabled={status === 'sending'}>Send for Review</button>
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
