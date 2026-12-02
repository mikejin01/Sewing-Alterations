// BUSINESS FACTS — the one file to edit when the business changes something.
// Name, address, phone, hours, services, reviews, social links, and images
// live here exactly once; the page, the booking form, the footer lists, and
// the JSON-LD schema are all generated from them. Prose lives in copy.js.
// Where each fact came from, and what's still unconfirmed:
// docs/content-brief.md.
//
// TEMPLATE: everything below is placeholder content. The phone number is a
// fictional 555-01xx number, so no booking reaches a real person.

import { base } from '$app/paths';

export const NAME = 'Your Business';

export const ADDRESS = {
	street: '123 Main St',
	city: 'Anytown',
	region: 'NY',
	zip: '10001',
	geo: { lat: 40.7128, lng: -74.006 },
	// a line under the address: floor, entrance, buzzer
	unitNote: 'Ground floor — look for the sign by the door.',
	transit: 'A short walk from the nearest subway stop. Street parking nearby.'
};
ADDRESS.lines = [ADDRESS.street, `${ADDRESS.city}, ${ADDRESS.region} ${ADDRESS.zip}`];
ADDRESS.oneLine = ADDRESS.lines.join(', ');

export const PHONE = {
	display: '(555) 555-0123',
	e164: '+15555550123'
};
PHONE.tel = `tel:${PHONE.e164}`;
PHONE.sms = `sms:${PHONE.e164}`;
// booking requests open WhatsApp to this number (see BookingModal)
PHONE.whatsapp = `https://wa.me/${PHONE.e164.slice(1)}`;

// `instagram` is required (Reviews, Visit and the footer link to it). The
// footer draws icons for instagram, facebook and tiktok; drop the ones the
// business doesn't use.
export const SOCIAL = {
	instagram: { label: 'Instagram', handle: '@yourbusiness', url: 'https://www.instagram.com/' },
	facebook: { label: 'Facebook', handle: 'yourbusiness', url: 'https://www.facebook.com/' },
	tiktok: { label: 'TikTok', handle: '@yourbusiness', url: 'https://www.tiktok.com/' }
};

export const LINKS = {
	// the Google Business Profile listing itself (reviews, photos, directions)
	google: 'https://www.google.com/maps',
	directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS.oneLine)}`,
	mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS.oneLine)}&output=embed`
};

// Google rating — a snapshot; update the count now and then.
export const RATING = { score: '5.0', count: 100, source: 'Google', asOf: '2026-01-01' };

// 24-hour "HH:MM"; a close past midnight is fine.
export const HOURS = [
	{
		label: 'Monday – Saturday',
		days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
		opens: '10:00',
		closes: '20:00'
	},
	{ label: 'Sunday', days: ['Sunday'], opens: '11:00', closes: '18:00' }
];
export const HOURS_NOTE = 'By appointment — book online, text, or WhatsApp.';

// Booking calendar. Time slots are generated from HOURS — the form collects
// a request and the business confirms it by message, so these only shape
// what a guest can pick.
export const BOOKING = {
	timeZone: 'America/New_York',
	slotMinutes: 30, // a slot every half hour
	sessionMinutes: 60, // latest start = closing time − this
	leadMinutes: 60, // today, the earliest slot is at least this far out
	daysAhead: 60, // how far ahead guests can book
	// true: the business also comes to the guest (home / hotel). Shows the
	// Out-calls section, its nav links, and the studio-or-out-call choice in
	// the booking form. false hides all of them.
	outcalls: true
};

/** "23:00" → "11:00 PM" */
export function formatTime(hhmm) {
	const [h, m] = hhmm.split(':').map(Number);
	return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

// Order here is the order on the menu, in the booking form, and in the
// footer. `group` picks the menu card: 'primary' (the large card) or
// 'secondary' (the side card); card titles are in copy.js → services.
// `prices: [{ min: 60, price: 90 }, …]` shows a price per length; leave it
// empty and the menu shows a Book button instead ("text for rates").
export const SERVICES = [
	{
		id: 'signature',
		group: 'primary',
		name: 'Signature Service',
		note: 'One line on what it is and who it’s for',
		prices: [
			{ min: 60, price: 90 },
			{ min: 90, price: 130 }
		]
	},
	{
		id: 'classic',
		group: 'primary',
		name: 'Classic Service',
		note: 'The everyday favourite, in a few words',
		prices: [{ min: 60, price: 80 }]
	},
	{
		id: 'deluxe',
		group: 'primary',
		name: 'Deluxe Service',
		note: 'The longer, more indulgent version',
		prices: []
	},
	{
		id: 'express',
		group: 'primary',
		name: 'Express Service',
		note: 'A quick visit for a busy day',
		prices: []
	},
	{
		id: 'add-on',
		group: 'secondary',
		name: 'Add-on Treatment',
		note: 'Something guests add to another service',
		prices: []
	},
	{
		id: 'specialty',
		group: 'secondary',
		name: 'Specialty Service',
		note: 'A smaller offering that rounds out the menu',
		prices: []
	}
];

export const serviceById = (id) => SERVICES.find((s) => s.id === id);

// Real Google reviews, quoted verbatim; "…" marks a trim. Names are
// shortened to a first name and initial. TEMPLATE: samples only — never
// publish these; replace them with the business's own reviews.
export const REVIEWS = [
	{
		source: 'google',
		name: 'Sample A.',
		text: 'Sample review. Replace with a real Google review, quoted word for word — a longer one reads best here: what the guest came in for, how they were looked after, and how they felt when they left. Trim the middle with “…” if it runs long.'
	},
	{
		source: 'google',
		name: 'Sample B.',
		text: 'Sample review. A short, specific one works well next to a long one — the problem they had and how it was solved.'
	},
	{
		source: 'google',
		name: 'Sample C.',
		text: 'Sample review. Pick reviews that talk about the service, the care and the space, so the wall covers different reasons to book.'
	},
	{
		source: 'google',
		name: 'Sample D.',
		text: 'Sample review. A guest describing the whole experience from start to finish — the welcome, the session itself, and the feeling afterward. Medium-long reviews keep the wall balanced.'
	},
	{
		source: 'google',
		name: 'Sample E.',
		text: 'Sample review. One that mentions the people — how attentive, kind or professional the staff were.'
	},
	{
		source: 'google',
		name: 'Sample F.',
		text: 'Sample review. A clear recommendation in a sentence or two. Highly recommended!'
	},
	{
		source: 'google',
		name: 'Sample G.',
		text: 'Sample review. A returning guest — they keep coming back.'
	},
	{
		source: 'google',
		name: 'Sample H.',
		text: 'Sample review. A first-timer who was nervous and ended up at ease — a good one to end the wall on.'
	}
];

// Free-license stock until the business supplies photos — sources and
// licenses in static/assets/images/README.md.
const ASSETS = `${base}/assets`;
const IMG = `${ASSETS}/images`;
export const IMAGES = {
	// the logo mark, an SVG used as a CSS mask so the page can colour it per
	// background (keep the business's original logo file in docs/brand/)
	logoMark: `${ASSETS}/brand/logo-mark.svg`,
	hero: `${IMG}/hero.jpg`,
	about: `${IMG}/about.jpg`,
	outcalls: `${IMG}/feature.jpg`,
	details: [1, 2, 3, 4].map((n) => `${IMG}/detail-${n}.jpg`)
};

// The reviews wall: written reviews and still-life photos in one masonry.
// `i` indexes REVIEWS / IMAGES.details; `ratio` follows each photo's own
// orientation.
export const FEED = [
	{ kind: 'review', i: 0 },
	{ kind: 'photo', i: 0, ratio: '2 / 3' },
	{ kind: 'review', i: 1 },
	{ kind: 'review', i: 2 },
	{ kind: 'review', i: 3 },
	{ kind: 'photo', i: 1, ratio: '4 / 5' },
	{ kind: 'review', i: 4 },
	{ kind: 'photo', i: 2, ratio: '1 / 1' },
	{ kind: 'review', i: 5 },
	{ kind: 'review', i: 6 },
	{ kind: 'photo', i: 3, ratio: '1 / 1' },
	{ kind: 'review', i: 7 }
];

// LocalBusiness structured data, generated from the facts above.
export const SCHEMA = {
	'@context': 'https://schema.org',
	// the closest schema.org type: DaySpa, BeautySalon, NailSalon, HairSalon,
	// HealthAndBeautyBusiness, or plain LocalBusiness
	'@type': 'HealthAndBeautyBusiness',
	name: NAME,
	description: 'One or two sentences: what the business offers, where, and how to book.',
	telephone: PHONE.e164,
	address: {
		'@type': 'PostalAddress',
		streetAddress: ADDRESS.street,
		addressLocality: ADDRESS.city,
		addressRegion: ADDRESS.region,
		postalCode: ADDRESS.zip,
		addressCountry: 'US'
	},
	geo: { '@type': 'GeoCoordinates', latitude: ADDRESS.geo.lat, longitude: ADDRESS.geo.lng },
	hasMap: LINKS.google,
	sameAs: Object.values(SOCIAL).map((s) => s.url),
	openingHoursSpecification: HOURS.map((h) => ({
		'@type': 'OpeningHoursSpecification',
		dayOfWeek: h.days,
		opens: h.opens,
		closes: h.closes
	}))
};
