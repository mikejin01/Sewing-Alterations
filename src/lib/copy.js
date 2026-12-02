// PAGE COPY — the sentences on the page, section by section (English only).
// Facts (phone, address, hours, services, rating, reviews) come from
// business.js; anything here that mentions one is derived, not retyped.
// Voice: warm, plain and personal, like Margie's own replies to her reviews;
// it leans on what her customers praise (care, patience, honesty, quick
// turnarounds). Notes in docs/content-brief.md → Voice. No claim here that
// isn't in her listing or reviews.

import { NAME, ADDRESS, PHONE, RATING, HOURS } from '$lib/business.js';

const daysOpen = HOURS.reduce((n, h) => n + h.days.length, 0);
const openRange = `${HOURS[0].days[0]} – ${HOURS.at(-1).days.at(-1)}`;

export const COPY = {
	announcement: {
		text: 'By appointment — call Margie to book.',
		// phones: one line
		short: 'Call to book',
		cta: PHONE.display
	},
	nav: [
		{ label: 'About', href: '#about' },
		{ label: 'Reviews', href: '#reviews' },
		{ label: 'Services', href: '#services' },
		{ label: 'Visit', href: '#visit' },
		// hidden automatically when BOOKING.outcalls is false
		{ label: 'Out-calls', href: '#outcalls' }
	],
	book: 'Book an Appointment',
	bookShort: 'Book',
	// the wordmark: a large "MARGIE" over a small "SEWING ALTERATIONS" (the
	// page uppercases both; screen readers get NAME)
	logo: { name: NAME.split(' ').at(-1), sub: NAME.replace(/ by \S+$/, '') },
	hero: {
		// the two giant display lines in the hero (keep each short)
		line1: 'It fits like',
		line2: 'a glove.',
		eyebrow: `Clothing alterations · ${ADDRESS.city}, Queens`,
		sub: 'Hems, wedding and bridesmaid dresses, sleeves and repairs, done with care and patience by Margie, by appointment on Union Street.',
		view: 'See Services',
		// visually hidden SEO H1
		h1: `${NAME} — Clothing Alterations in ${ADDRESS.city}, Queens`,
		imageAlt: 'Hands pinning the lace bodice of a wedding dress on a dress form',
		// proof points under the hero buttons (the first links to Google)
		trust: [`${RATING.score} on ${RATING.source} · ${RATING.count} reviews`, 'By appointment', `Open ${openRange}`]
	},
	about: {
		eyebrow: 'About Margie',
		title: 'Careful work, honest advice.',
		paragraphs: [
			`Margie does clothing alterations by appointment at ${ADDRESS.street} in ${ADDRESS.city}, Queens. Bring in a dress that’s too long, a coat whose sleeves need shortening, or a seam that’s come apart, and she’ll work out the best way to fix it.`,
			'Her customers mention the same things again and again: she takes her time, checks a hem from every angle, notices when a dress was uneven to begin with, and tells you honestly whether an alteration is going to work.',
			'Many of her reviews come from brides, bridesmaids and wedding guests who came to her on short notice, days before the wedding.'
		],
		// Margie's own words, from her replies to her Google reviews
		quote: '“I’m here anytime for you.” — Margie',
		cta: 'Plan Your Visit',
		imageAlt: 'Hands putting a pin into a fold of cream fabric',
		stats: [
			{ stat: `${RATING.score}★`, label: `${RATING.source} rating` },
			{ stat: String(RATING.count), label: `${RATING.source} reviews` },
			{ stat: '1:1', label: 'Fittings with Margie' },
			{ stat: String(daysOpen), label: 'Days a week' }
		]
	},
	marquee: ['It fits like a glove', 'Hemming · Bridal · Fittings · Sleeves · Repairs', `${ADDRESS.street}, ${ADDRESS.city}`],
	reviews: {
		eyebrow: 'Customer reviews',
		title: 'In their words',
		rating: `${RATING.score} on ${RATING.source} · ${RATING.count} reviews`,
		google: 'Read All Reviews on Google',
		srGoogle: 'Review from Google',
		// caption on a customer's photo in the wall (FEED `credit`)
		photoBy: (name) => `Photo: ${name} on Google`
	},
	services: {
		eyebrow: 'What Margie does',
		title: 'Alterations',
		// titles of the two menu cards (SERVICES `group` in business.js)
		primaryTitle: 'Alterations',
		secondaryTitle: 'Repairs & custom changes',
		ratesNote: 'Every garment is different, so prices depend on the work — call for a quote. Short on time before an event? Call and ask.',
		outcallsNote: 'Prefer to stay in? Ask about a home visit.',
		outcallsLink: 'About home visits'
	},
	visit: {
		eyebrow: 'Visit',
		title: `Find Margie in ${ADDRESS.city}`,
		directions: 'Get Directions',
		labels: { call: 'Call to book', whatsapp: 'WhatsApp', instagram: 'Instagram' },
		hoursTitle: 'Hours',
		bookOnline: 'Book an Appointment',
		call: 'Call Margie'
	},
	// only shown when BOOKING.outcalls is true
	outcalls: {
		eyebrow: 'Home visits',
		title: 'Margie comes to you.',
		body: `Can’t make it to ${ADDRESS.street}? Ask Margie about a fitting at your home.`,
		perks: ['Say where you are when you call', 'Margie confirms the time and place with you'],
		claim: 'Book a Home Visit',
		whatsapp: 'Message on WhatsApp',
		reassurance: 'Travel and availability vary — Margie confirms on the phone.',
		imageAlt: 'Lace wedding-dress bodice on a dress form'
	},
	footer: {
		tagline: 'It fits like a glove.',
		servicesTitle: 'Services',
		studioTitle: 'Explore',
		studio: [
			{ label: 'About', href: '#about' },
			{ label: 'Reviews', href: '#reviews' },
			{ label: 'Services', href: '#services' },
			{ label: 'Visit', href: '#visit' },
			{ label: 'Out-calls', href: '#outcalls' }
		],
		visitTitle: 'Visit',
		hoursTitle: 'Hours',
		legal: `© ${new Date().getFullYear()} ${NAME}. All rights reserved.`,
		// a one-line note the business's field needs, or '' to hide it
		disclaimer: ''
	},
	booking: {
		steps: ['Service', 'Date & time', 'Your details'],
		back: 'Back',
		close: 'Close',
		// step 1
		serviceTitle: 'What can Margie help with?',
		where: 'Where would you like your fitting?',
		whereStudio: 'At Margie’s',
		whereStudioNote: `${ADDRESS.street}, ${ADDRESS.city}`,
		whereOutcall: 'Home visit',
		whereOutcallNote: 'At your home',
		ratesByText: 'Quote by phone',
		// step 2
		dateTitle: 'Pick a date & time',
		// keep these two in line with BOOKING.timeZone in business.js
		timezone: 'Times are shown in New York time (ET).',
		tzShort: 'New York time (ET)',
		prevWeek: 'Previous week',
		nextWeek: 'Next week',
		prevMonth: 'Previous month',
		nextMonth: 'Next month',
		showMonth: 'Show the full month',
		showWeek: 'Show one week',
		today: 'Today',
		tomorrow: 'Tomorrow',
		periods: { morning: 'Morning', afternoon: 'Afternoon', evening: 'Evening' },
		noAvailability: 'Not open',
		// step 3
		detailsTitle: 'Your details',
		name: 'Full name',
		phone: 'Phone',
		phonePlaceholder: '(555) 555-5555',
		email: 'Email (optional)',
		emailPlaceholder: 'name@example.com',
		address: 'Your address',
		addressPlaceholder: 'Street and apartment number',
		notes: 'Notes (optional)',
		notesPlaceholder: 'What needs altering, and the date of your event if there is one…',
		notesLeft: (n) => `${n} character${n === 1 ? '' : 's'} left`,
		errName: 'Please add your name.',
		errPhone: 'Please enter a 10-digit US phone number so Margie can call you.',
		errEmail: 'Please check your email address.',
		errAddress: 'Please add the address for your home visit.',
		fine: 'Margie confirms every appointment by phone. Nothing is charged online.',
		confirm: 'Request Appointment',
		// summary panel
		summaryTitle: 'Appointment summary',
		edit: 'Edit',
		pickService: 'No service chosen yet',
		pickTime: 'Date & time not chosen yet',
		// after submitting
		doneTitle: (first) => `Thank you${first ? `, ${first}` : ''}!`,
		doneBody: (r) => `Margie will call you at ${r.phone} to confirm your appointment: ${r.service}, ${r.when}.`,
		// DEMO: nothing is sent yet; remove this line once requests are delivered
		doneDemo: 'This is a demo site, so your request wasn’t sent. To book now, call'
	},
	seo: {
		// "<Name> | <what it is> in <neighbourhood>, <city>" — under ~60 characters
		title: `${NAME} | ${ADDRESS.city}, Queens`,
		// ~150 characters: services, place, proof, how to book
		description: `Clothing alterations in ${ADDRESS.city}, Queens: hemming, bridal and bridesmaid dresses, fittings and repairs. ${RATING.score}★ on ${RATING.source}. Call ${PHONE.display}.`
	}
};
