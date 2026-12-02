// Sends a form submission to the Google Apps Script mail relay.
//
// The relay currently only implements doGet and reads the payload from the `data` query parameter,
// so this stays a GET request. Moving the relay to doPost (and this call to a POST body) would keep
// names, emails and messages out of request URLs and server logs.
const RELAY_URL =
	'https://script.google.com/macros/s/AKfycbwj4hvut-et1gj3JZCZNcDgx6LBDnsnrCxddfrT3fmF5wG9VQUS2Zi6qkkzfhpf69_MKQ/exec';

/**
 * @param {{ name: string, email: string, subject: string, message: string }} payload
 * @returns {Promise<void>} resolves when the relay accepted the message, rejects otherwise
 */
export async function sendMessage(payload) {
	const url = new URL(RELAY_URL);
	// URLSearchParams percent-encodes everything, including & # + which encodeURI left intact
	// and which used to truncate messages containing them.
	url.searchParams.set('data', JSON.stringify(payload));

	const response = await fetch(url);
	if (!response.ok) {
		throw new Error(`Message relay responded with ${response.status}`);
	}
	const result = await response.json().catch(() => null);
	if (result && (result.result === 'error' || result.status === 'error')) {
		throw new Error('Message relay reported an error');
	}
}
