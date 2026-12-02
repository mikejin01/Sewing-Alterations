// BUSINESS FACTS — the one file to edit when the business changes something.
// Name, address, phone, hours, services, reviews, social links, and images
// live here exactly once; the page, the booking form, the footer lists, and
// the JSON-LD schema are all generated from them. Prose lives in copy.js.
// Where each fact came from, and what's still unconfirmed:
// docs/content-brief.md.

import { base } from '$app/paths';

export const NAME = 'Sewing Alterations by Margie';

export const ADDRESS = {
	street: '25-12 Union St',
	city: 'Flushing',
	region: 'NY',
	zip: '11354',
	geo: { lat: 40.775476, lng: -73.8262575 },
	// a line under the address: floor, entrance, buzzer ('' hides it)
	unitNote: '',
	// getting there: transit, parking ('' hides it)
	transit: ''
};
ADDRESS.lines = [ADDRESS.street, `${ADDRESS.city}, ${ADDRESS.region} ${ADDRESS.zip}`];
ADDRESS.oneLine = ADDRESS.lines.join(', ');

// Margie books by phone call: the booking form ends in a tap-to-call, and the
// page has no text or WhatsApp links. To offer either, add
// `PHONE.sms = \`sms:${PHONE.e164}\`` or
// `PHONE.whatsapp = \`https://wa.me/${PHONE.e164.slice(1)}\``; the page shows
// those links only when they're set.
export const PHONE = {
	display: '(718) 216-0910',
	e164: '+17182160910'
};
PHONE.tel = `tel:${PHONE.e164}`;

// No social accounts found. The footer draws icons for instagram, facebook
// and tiktok, and Reviews and Visit link to instagram, only for the ones set
// here: { label, handle, url }.
export const SOCIAL = {};

export const LINKS = {
	// the Google Business Profile listing itself (reviews, photos, directions)
	google: 'https://maps.app.goo.gl/gkQNYJsK6qHLStvCA',
	directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS.oneLine)}`,
	mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS.oneLine)}&output=embed`
};

// Google rating — a snapshot; update the count now and then.
export const RATING = { score: '5.0', count: 18, source: 'Google', asOf: '2026-12-02' };

// 24-hour "HH:MM"; a close past midnight is fine. Closed Sundays (no row).
export const HOURS = [
	{
		label: 'Monday – Friday',
		days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
		opens: '11:00',
		closes: '16:00'
	},
	{ label: 'Saturday', days: ['Saturday'], opens: '11:00', closes: '14:00' }
];
export const HOURS_NOTE = 'Closed Sundays. By appointment — please call before you come.';

// Booking calendar. Time slots are generated from HOURS — the form helps a
// customer pick a service and a time, then they call to book it, so these
// only shape what they can pick.
export const BOOKING = {
	timeZone: 'America/New_York',
	slotMinutes: 30, // a slot every half hour
	sessionMinutes: 30, // a fitting; latest start = closing time − this
	leadMinutes: 60, // today, the earliest slot is at least this far out
	daysAhead: 60, // how far ahead customers can pick
	// true: the business also comes to the customer (home / hotel). Shows the
	// Out-calls section, its nav links, and the studio-or-out-call choice in
	// the booking form. false hides all of them. Off until Margie confirms.
	outcalls: false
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
// empty and the menu shows a Book button instead. No prices are published,
// and this list comes from what her reviews describe.
export const SERVICES = [
	{
		id: 'hemming',
		group: 'primary',
		name: 'Hemming',
		note: 'Dresses, skirts and pants, even with lace or detail at the hem',
		prices: []
	},
	{
		id: 'bridal',
		group: 'primary',
		name: 'Bridal & Bridesmaid Dresses',
		note: 'Wedding, bridesmaid and guest dresses, ready for the day',
		prices: []
	},
	{
		id: 'fitting',
		group: 'primary',
		name: 'Taking In & Fitting',
		note: 'Waists, bodices and shoulder straps adjusted to fit',
		prices: []
	},
	{
		id: 'sleeves',
		group: 'primary',
		name: 'Sleeves',
		note: 'Shortened or reshaped, from winter coats to lace',
		prices: []
	},
	{
		id: 'custom',
		group: 'secondary',
		name: 'Custom Changes',
		note: 'A closed-up neckline, or a whole new back piece',
		prices: []
	},
	{
		id: 'repairs',
		group: 'secondary',
		name: 'Repairs',
		note: 'Broken seams and torn spots sewn back together',
		prices: []
	}
];

export const serviceById = (id) => SERVICES.find((s) => s.id === id);

// Real Google reviews, quoted verbatim; "…" marks a trim. Names are
// shortened to a first name and initial. Why these eight:
// docs/content-brief.md → Review selection.
export const REVIEWS = [
	{
		source: 'google',
		name: 'Gloria E.',
		text: 'Margie is absolutely heaven sent! I had a dress that needed to be hemmed just a few days before a wedding. Margie agreed to fix my dress, she has an incredible eye and attention to detail! She noticed the back of the dress was shorter than the front and was able to make the bottom of the dress look even and hemmed it in such a beautiful way. … I am so amazed by Margie’s work. She is a professional in every sense of the word and her work is top notch.'
	},
	{
		source: 'google',
		name: 'Karen T.',
		text: 'Margie is great. Professional, reasonably priced, And most important to me: honest about whether an alteration is going to work. I recommend her work.'
	},
	{
		source: 'google',
		name: 'Wendy L.',
		text: 'Margie is amazing!! … She is super sweet and willing to work with you to give you what you want for any alterations. She is super efficient, I needed a bridesmaid dress altered on short notice and she gave it back to me very fast with great work. She also created a whole new back piece because my dress just wasn’t working. She’s so creative.'
	},
	{
		source: 'google',
		name: 'Stefany T.',
		text: 'Margie is an adorable person and helped me when i needed her the most, i had to fix my wedding dress 1 week before the date, it was really hard task but she did it, she fix the lace arm sleeves to make a little more open for my arms and she was really dedicated, because it was a difficult fabric, it was excellent. She also made it tighter on my waist. …'
	},
	{
		source: 'google',
		name: 'Betty M.',
		text: 'I had a great experience with Margie altering the sleeves of my coats. She was quick, efficient and professional. She provided good advice and was straight forwarded about how she will make the alterations. The end results were excellent. Pricing was very reasonable. I would go back to Margie again in the future and recommend her services to my friends and family.'
	},
	{
		source: 'google',
		name: 'Alex',
		text: 'Great experience! Came in to shorten my dog’s sweater sleeves—funny mix-up at first, but she quickly understood and did an excellent job. Got it down same day. Friendly, great pricing and highly recommend!'
	},
	{
		source: 'google',
		name: 'Harry K.',
		text: "Working with Margie was a fantastic experience. … Margie has been in the neighborhood sewing since I was a child and it wasn't until I got a fancy new mask that needed fixing that I rediscovered her. I'm very glad I did and I will happily go to her for any of my future sewing needs for my items and accessories!"
	},
	{
		source: 'google',
		name: 'Kimarie Y.',
		text: "I highly recommend Margie! She hemmed my dress for a friend's wedding and really took her time to make sure everything was even. She even noticed that the dress came uneven originally and took extra care to make sure the new length was perfect on me. She did a phenomenal job!"
	}
];

// Sources and licenses: static/assets/images/README.md. hero, about and
// feature are free-license stock; details 1–4 are customers' own photos from
// the Google listing (credited on the reviews wall), used for the demo at the
// user's request — get each customer's OK or replace them before launch.
const ASSETS = `${base}/assets`;
const IMG = `${ASSETS}/images`;
export const IMAGES = {
	// the logo mark, an SVG used as a CSS mask so the page can colour it per
	// background (a business's original logo file goes in docs/brand/)
	logoMark: `${ASSETS}/brand/logo-mark.svg`,
	hero: `${IMG}/hero.jpg`,
	about: `${IMG}/about.jpg`,
	outcalls: `${IMG}/feature.jpg`,
	details: [1, 2, 3, 4].map((n) => `${IMG}/detail-${n}.jpg`)
};

// The reviews wall: written reviews and photos in one masonry. `i` indexes
// REVIEWS / IMAGES.details; `ratio` follows each photo's own orientation;
// `credit` (optional) names who took the photo, shown on the tile.
export const FEED = [
	{ kind: 'review', i: 0 },
	{ kind: 'photo', i: 0, ratio: '3 / 4', credit: 'Gloria E.' },
	{ kind: 'review', i: 1 },
	{ kind: 'review', i: 2 },
	{ kind: 'review', i: 3 },
	{ kind: 'photo', i: 1, ratio: '3 / 4', credit: 'Sarah S.' },
	{ kind: 'review', i: 4 },
	{ kind: 'photo', i: 2, ratio: '3 / 4', credit: 'Kimarie Y.' },
	{ kind: 'review', i: 5 },
	{ kind: 'review', i: 6 },
	{ kind: 'photo', i: 3, ratio: '3 / 4', credit: 'Kimarie Y.' },
	{ kind: 'review', i: 7 }
];

// LocalBusiness structured data, generated from the facts above.
const sameAs = Object.values(SOCIAL).map((s) => s.url);
export const SCHEMA = {
	'@context': 'https://schema.org',
	// schema.org has no tailor or alterations type; LocalBusiness is closest
	'@type': 'LocalBusiness',
	name: NAME,
	description:
		'Clothing alterations by appointment in Flushing, Queens: hemming, bridal and bridesmaid dresses, fittings, sleeves and repairs — call to book.',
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
	...(sameAs.length && { sameAs }),
	openingHoursSpecification: HOURS.map((h) => ({
		'@type': 'OpeningHoursSpecification',
		dayOfWeek: h.days,
		opens: h.opens,
		closes: h.closes
	}))
};
