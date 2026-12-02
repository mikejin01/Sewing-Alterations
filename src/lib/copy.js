// PAGE COPY — the sentences on the page, section by section (English only).
// Facts (phone, address, hours, services, rating, reviews) come from
// business.js; anything here that mentions one is derived, not retyped.
// Voice: write it in the business's own voice — take the adjectives from
// their Google Business Profile description and social bios, and note the
// voice in docs/content-brief.md.
//
// TEMPLATE: every sentence below is placeholder copy for an appointment
// studio. Rewrite all of it for the business; keep the structure (the page
// reads these keys).

import { NAME, ADDRESS, PHONE, RATING, HOURS } from '$lib/business.js';

const openDaily = HOURS.reduce((n, h) => n + h.days.length, 0) === 7;

export const COPY = {
	announcement: {
		text: 'By appointment — book online, text, or WhatsApp.',
		// phones: one line
		short: 'Book, text, or WhatsApp',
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
	// small spaced line under the header wordmark
	logoSub: `${ADDRESS.city.toUpperCase()} · ${ADDRESS.region}`,
	hero: {
		// the two giant display lines in the hero (keep each short)
		line1: 'Slow down,',
		line2: 'and feel better.',
		eyebrow: `${ADDRESS.city}, ${ADDRESS.region}`,
		sub: `One or two sentences on what ${NAME} offers, where, and why guests love it — the line that makes someone book.`,
		view: 'See Services',
		// visually hidden SEO H1
		h1: `${NAME} — Appointment Studio in ${ADDRESS.city}, ${ADDRESS.region}`,
		imageAlt: 'Describe the hero photo for screen readers',
		// proof points under the hero buttons (the first links to Google)
		trust: [`${RATING.score} on ${RATING.source} · ${RATING.count} reviews`, 'By appointment', 'Private, unhurried sessions']
	},
	about: {
		eyebrow: `About ${NAME}`,
		title: 'A calm place, just for you.',
		paragraphs: [
			`Who ${NAME} is and where to find them: the people behind it, the neighbourhood, and what makes the space feel different the moment you walk in.`,
			'How a visit works: what happens first, how the service is tailored to each guest, and the care that goes into the details.',
			'What guests can expect to leave with — the feeling the business wants every visit to end on.'
		],
		quote: '“A short line the business would put on the wall.”',
		cta: 'Plan Your Visit',
		imageAlt: 'Describe the about photo for screen readers',
		stats: [
			{ stat: `${RATING.score}★`, label: `${RATING.source} rating` },
			{ stat: String(RATING.count), label: `${RATING.source} reviews` },
			{ stat: '1:1', label: 'Private sessions' },
			openDaily ? { stat: '7', label: 'Days a week' } : { stat: 'Easy', label: 'Online booking' }
		]
	},
	marquee: ['Slow down, and feel better', 'Signature · Classic · Deluxe · Express', `${ADDRESS.street}, ${ADDRESS.city}`],
	reviews: {
		eyebrow: 'Guest reviews',
		title: 'In their words',
		rating: `${RATING.score} on ${RATING.source} · ${RATING.count} reviews`,
		google: 'Read All Reviews on Google',
		srGoogle: 'Review from Google'
	},
	services: {
		eyebrow: 'What we offer',
		title: 'Services',
		// titles of the two menu cards (SERVICES `group` in business.js)
		primaryTitle: 'Main services',
		secondaryTitle: 'Extras',
		// shown in the price column for any service without `prices` yet
		noPrice: 'Text for rates',
		ratesNote: 'Rates depend on the service and length — text or WhatsApp for anything not listed.',
		outcallsNote: 'Prefer to stay in? Most services are also available as an out-call.',
		outcallsLink: 'About out-calls'
	},
	visit: {
		eyebrow: 'Visit',
		title: `Find us in ${ADDRESS.city}`,
		directions: 'Get Directions',
		labels: { call: 'Call or text', whatsapp: 'WhatsApp', instagram: 'Instagram' },
		hoursTitle: 'Hours',
		bookOnline: 'Book an Appointment',
		text: 'Text Us'
	},
	// only shown when BOOKING.outcalls is true
	outcalls: {
		eyebrow: 'Out-calls',
		title: 'We’ll come to you.',
		body: `Can’t make it in? Book an out-call and ${NAME} comes to your home or hotel — the same care, with nowhere to be afterward.`,
		perks: ['Home and hotel visits — say where the business travels', 'Send your address or hotel with a preferred time'],
		claim: 'Book an Out-call',
		whatsapp: 'Message on WhatsApp',
		reassurance: 'Travel times and availability vary — we’ll confirm by message.',
		imageAlt: 'Describe the out-calls photo for screen readers'
	},
	footer: {
		tagline: 'Slow down, and feel better.',
		servicesTitle: 'Services',
		studioTitle: 'Studio',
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
		// a one-line note the business's field needs (health, results), or ''
		disclaimer: 'Please tell us about injuries, pregnancy, or health conditions before your appointment.'
	},
	booking: {
		steps: ['Service', 'Date & time', 'Your details'],
		back: 'Back',
		close: 'Close',
		// step 1
		serviceTitle: 'Choose a service',
		where: 'Where would you like your session?',
		whereStudio: 'At the studio',
		whereStudioNote: `${ADDRESS.street}, ${ADDRESS.city}`,
		whereOutcall: 'Out-call',
		whereOutcallNote: 'Your home or hotel',
		ratesByText: 'Rates by text',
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
		noAvailability: 'No availability',
		// step 3
		detailsTitle: 'Your details',
		name: 'Full name',
		phone: 'Phone',
		phonePlaceholder: '(555) 555-5555',
		email: 'Email (optional)',
		emailPlaceholder: 'name@example.com',
		address: 'Address or hotel',
		addressPlaceholder: 'Street, apt / hotel and room number',
		notes: 'Notes (optional)',
		notesPlaceholder: 'Pressure preference, areas to focus on, anything to avoid…',
		notesLeft: (n) => `${n} character${n === 1 ? '' : 's'} left`,
		errName: 'Please tell us your name.',
		errPhone: 'Please enter a 10-digit US phone number we can text.',
		errEmail: 'Please check your email address.',
		errAddress: 'Please add the address or hotel for your out-call.',
		fine: 'We’ll confirm your time by text. Nothing is charged online.',
		confirm: 'Confirm Booking',
		// summary panel
		summaryTitle: 'Appointment summary',
		edit: 'Edit',
		pickService: 'No service chosen yet',
		pickTime: 'Date & time not chosen yet',
		// after Confirm
		doneTitle: 'Almost done!',
		doneBody: 'WhatsApp is open with your booking request — tap send and we’ll text you to confirm your time.',
		doneFallback: 'WhatsApp didn’t open?',
		doneFallbackLink: 'Open it here',
		// the message the studio receives; `r` is the finished request
		message: (r) =>
			[
				`Hi ${NAME}! I’d like to book an appointment.`,
				'',
				`Service: ${r.service}`,
				`When: ${r.when}`,
				`Where: ${r.where}`,
				'',
				`Name: ${r.name}`,
				`Phone: ${r.phone}`,
				r.email ? `Email: ${r.email}` : null,
				r.notes ? `Notes: ${r.notes}` : null
			]
				.filter((line) => line !== null)
				.join('\n')
	},
	seo: {
		// "<Name> | <what it is> in <neighbourhood>, <city>" — under ~60 characters
		title: `${NAME} | Appointment Studio in ${ADDRESS.city}, ${ADDRESS.region}`,
		// ~150 characters: services, place, proof, how to book
		description: `Book your next appointment at ${NAME}, ${ADDRESS.oneLine}. ${RATING.score}★ on ${RATING.source}. Book online, text, or WhatsApp ${PHONE.display}.`
	}
};
