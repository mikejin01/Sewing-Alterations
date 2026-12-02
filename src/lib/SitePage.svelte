<script>
	// The whole one-page site, markup + scoped styles, in the "Illustrative"
	// style: a warm storybook studio — paper background, wave bands, chunky
	// soft-serif display type, a wordmark logo, a photo-collage hero, a marquee
	// strip, sparkle/squiggle/clover/sprig doodles, a wave-top footer.
	// Colours come from the :root tokens in app.css.
	//
	// Facts come from $lib/business.js, sentences from $lib/copy.js — nothing
	// here should hard-code a phone number, service, or business name.
	// Every Book button opens BookingModal, which ends in a call to the
	// business (no backend). Instagram, WhatsApp and text links show only when
	// SOCIAL.instagram, PHONE.whatsapp or PHONE.sms are set. Section order alternates paper / band:
	// Announcement → Header → Hero → About (band) → Marquee → Reviews →
	// Services (band) → Visit → Out-calls (if BOOKING.outcalls) → Footer (band).
	// All styles are scoped il-*; only the booking modal's live in app.css.
	import { openBooking } from '$lib/booking.svelte.js';
	import { reveal, scrolled } from '$lib/actions.js';
	import {
		NAME,
		ADDRESS,
		PHONE,
		SOCIAL,
		LINKS,
		HOURS,
		HOURS_NOTE,
		SERVICES,
		REVIEWS,
		IMAGES,
		FEED,
		BOOKING,
		formatTime
	} from '$lib/business.js';
	import { COPY as C } from '$lib/copy.js';

	const hoursRows = HOURS.map((h) => ({
		day: h.label,
		time: `${formatTime(h.opens)} – ${formatTime(h.closes)}`
	}));
	const primaryServices = SERVICES.filter((s) => s.group === 'primary');
	const secondaryServices = SERVICES.filter((s) => s.group !== 'primary');
	// nav and footer links, minus the out-calls section when it's switched off
	const shown = (links) => links.filter((l) => BOOKING.outcalls || l.href !== '#outcalls');
	// the logo mark is one SVG used as a CSS mask, so each spot can colour it
	const markStyle = `--mark: url('${IMAGES.logoMark}')`;

	/* ---------- announcement bar ---------- */
	let annOpen = $state(true);

	/* ---------- nav ---------- */
	let navOpen = $state(false);
	const closeNav = () => (navOpen = false);
	$effect(() => {
		document.body.style.overflow = navOpen ? 'hidden' : '';
		return () => (document.body.style.overflow = '');
	});

	/* ---------- marquee strip ----------
	   The strip holds two identical halves and slides exactly one half (-50%)
	   before snapping back, so the seam is invisible — but only if a half is at
	   least as wide as the viewport. How many repeats that takes depends on the
	   phrase and the window, so measure one span and repeat from that. Duration
	   is measured too, keeping the strip at a steady px/second. */
	const MARQUEE_SPEED = 50; // px per second
	let marqueeCopies = $state(4);

	function marqueeFill(node, set) {
		const measure = () => {
			const unit = node.querySelector('span')?.getBoundingClientRect().width ?? 0;
			if (!unit) return;
			const copies = Math.max(2, Math.ceil(node.clientWidth / unit) + 1);
			node.style.setProperty('--il-marquee-dur', `${(copies * unit) / MARQUEE_SPEED}s`);
			set(copies);
		};
		const ro = new ResizeObserver(measure);
		ro.observe(node);
		// the display face lands after first paint and changes the span width
		document.fonts?.ready.then(measure);
		return { destroy: () => ro.disconnect() };
	}
</script>

<!-- =============== brand + reusable hand-drawn bits =============== -->
<!-- wordmark: two lines beside the mark — the name in wide Didone capitals
     over a small tracked line of the same width (words in C.logo, copy.js).
     Sized by font-size on .il-wordmark, so the header and footer scale it
     alone. -->
{#snippet wordmark()}
	<span class="il-wordmark" aria-hidden="true">
		<span class="il-wordmark-name">{C.logo.name}</span>
		<span class="il-wordmark-sub">{C.logo.sub}</span>
	</span>
{/snippet}

<!-- leaf sprig, after the logo's leaves — peeks out from behind the hero frame -->
{#snippet sprig()}
	<svg viewBox="0 0 80 80" aria-hidden="true" focusable="false">
		<path d="M12 72 C28 56 42 40 66 12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
		<path d="M37 45 C28 31 32 18 47 12 C51 27 47 39 37 45 Z" fill="currentColor" />
		<path d="M45 38 C59 34 69 39 75 51 C61 57 51 51 45 38 Z" fill="currentColor" />
		<path d="M24 58 C16 50 15 42 20 34 C29 40 30 50 24 58 Z" fill="currentColor" opacity="0.7" />
	</svg>
{/snippet}

<!-- four-point sparkle with a companion dot -->
{#snippet sparkle()}
	<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
		<path d="M20 4 C21.8 13.5 26.5 18.2 36 20 C26.5 21.8 21.8 26.5 20 36 C18.2 26.5 13.5 21.8 4 20 C13.5 18.2 18.2 13.5 20 4 Z" />
		<circle cx="40" cy="38" r="2.6" fill="currentColor" stroke="none" />
	</svg>
{/snippet}

<!-- loose vertical squiggle -->
{#snippet squiggle()}
	<svg viewBox="0 0 60 190" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" aria-hidden="true" focusable="false">
		<path d="M30 8 C8 34 52 52 30 78 C8 104 52 122 30 148 C19 161 22 174 32 182" />
	</svg>
{/snippet}

<!-- soft clover / cloud blob -->
{#snippet clover()}
	<svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true" focusable="false">
		<circle cx="38" cy="38" r="30" />
		<circle cx="82" cy="38" r="30" />
		<circle cx="38" cy="82" r="30" />
		<circle cx="82" cy="82" r="30" />
		<rect x="34" y="34" width="52" height="52" />
	</svg>
{/snippet}

<!-- organic wave band edge; flip=true turns it into a bottom edge -->
{#snippet wave(color, flip = false)}
	<div class="il-wave" class:flip aria-hidden="true" style="color:{color}">
		<svg viewBox="0 0 1440 84" preserveAspectRatio="none" fill="currentColor">
			<path
				d="M0,52 C110,18 260,78 430,62 C590,47 670,8 830,20 C990,32 1070,80 1230,66 C1330,57 1395,34 1440,40 L1440,84 L0,84 Z"
			/>
		</svg>
	</div>
{/snippet}

<!-- one row of the services menu: prices once the business confirms them,
     otherwise a Book button for that service -->
{#snippet serviceRow(s)}
	<li>
		<span class="il-price-name">
			{s.name}
			<span class="il-price-note">{s.note}</span>
		</span>
		<span class="il-price-dots" aria-hidden="true"></span>
		{#if s.prices.length}
			<span class="il-price-opts">
				{#each s.prices as p}
					<span class="il-price-opt">
						<span class="il-price-min">{p.min} min</span>
						<span class="il-price-val">${p.price}</span>
					</span>
				{/each}
			</span>
		{:else}
			<button class="il-price-book" onclick={() => openBooking(s.id)} aria-label="{C.bookShort} {s.name}">
				{C.bookShort} <span aria-hidden="true">→</span>
			</button>
		{/if}
	</li>
{/snippet}

<!-- social / channel glyphs -->
{#snippet googleG()}
	<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
		<path fill="#EA4335" d="M24 9.5c3.5 0 6.7 1.2 9.2 3.6l6.9-6.9C35.9 2.4 30.5 0 24 0 14.6 0 6.5 5.4 2.6 13.2l8 6.2C12.4 13.7 17.7 9.5 24 9.5z" />
		<path fill="#4285F4" d="M47 24.6c0-1.6-.2-3.1-.4-4.6H24v9h12.9c-.6 3-2.3 5.5-4.8 7.2l7.7 6C44.4 38 47 31.9 47 24.6z" />
		<path fill="#FBBC05" d="M10.5 28.6A14.5 14.5 0 0 1 9.8 24c0-1.6.3-3.1.8-4.6l-8-6.2A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.2z" />
		<path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.2 1.5-4.9 2.3-8.2 2.3-6.3 0-11.6-4.2-13.5-9.9l-7.9 6.2C6.5 42.6 14.6 48 24 48z" />
	</svg>
{/snippet}
{#snippet glyph(name)}
	<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
		{#if name === 'instagram'}
			<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
				<rect x="3" y="3" width="18" height="18" rx="5.5" />
				<circle cx="12" cy="12" r="4.2" />
			</g>
			<circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
		{:else if name === 'facebook'}
			<path fill="currentColor" d="M13.6 21v-7.4h2.5l.4-2.9h-2.9V8.9c0-.8.2-1.4 1.4-1.4h1.6V4.9c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.1H8v2.9h2.5V21Z" />
		{:else if name === 'tiktok'}
			<path fill="currentColor" d="M16.7 5.9A4.2 4.2 0 0 1 15.6 3h-3v12.1a2.6 2.6 0 1 1-2.6-2.6c.3 0 .6 0 .8.1V9.5a5.7 5.7 0 1 0 4.8 5.6V9.2a7.2 7.2 0 0 0 4.2 1.3v-3a4.2 4.2 0 0 1-3.1-1.6Z" />
		{:else if name === 'whatsapp'}
			<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M4 20.2l1.2-3.8a8.2 8.2 0 1 1 3 2.9Z" />
			<path fill="currentColor" d="M9.3 8.3c.2-.4.4-.4.6-.4h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.1.3 0 .5.5.9 1.3 1.7 2.3 2.2.2.1.4.1.5 0l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.2.1.4.3.3.5 0 .5-.2 1.2-.8 1.5-.6.4-1.5.4-2.6 0a8 8 0 0 1-4.4-4.2c-.4-1-.4-2 .3-3.2Z" />
		{/if}
	</svg>
{/snippet}

<div class="il-page">
	<!-- ============================== ANNOUNCEMENT BAR ============================== -->
	{#if annOpen}
		<div class="il-announce">
			<p>
				<span class="il-announce-long">{C.announcement.text}</span>
				<span class="il-announce-short">{C.announcement.short}</span>
				<a href={PHONE.tel}>{C.announcement.cta}</a>
			</p>
			<button class="il-announce-x" onclick={() => (annOpen = false)} aria-label="Dismiss">
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
			</button>
		</div>
	{/if}

	<!-- ============================== HEADER ============================== -->
	<header class="il-header" id="top" class:nav-open={navOpen} use:scrolled>
		<div class="il-header-inner">
			<button
				class="il-hamburger"
				aria-label="Toggle menu"
				aria-expanded={navOpen}
				onclick={() => (navOpen = !navOpen)}
			>
				<span></span><span></span><span></span>
			</button>

			<nav class="il-nav" aria-label="Primary">
				{#each shown(C.nav) as link}
					<a href={link.href}>{link.label}</a>
				{/each}
			</nav>

			<a href="#top" class="il-logo" onclick={closeNav} aria-label="{NAME} — back to top">
				<span class="il-mark" style={markStyle} aria-hidden="true"></span>
				{@render wordmark()}
			</a>

			<div class="il-header-right">
				<a class="il-header-phone" href={PHONE.tel}>{PHONE.display}</a>
				<button
					class="il-btn il-btn-fill il-btn-sm il-book"
					onclick={() => {
						openBooking();
						closeNav();
					}}
				>
					<span class="il-book-long">{C.book}</span>
					<span class="il-book-short">{C.bookShort}</span>
				</button>
			</div>
		</div>

		{#if navOpen}
			<!-- full-screen mobile menu -->
			<div class="il-menu">
				<nav aria-label="Menu">
					{#each shown(C.nav) as link}
						<a href={link.href} onclick={closeNav}>{link.label}</a>
					{/each}
				</nav>
				<a class="il-menu-phone" href={PHONE.tel}>{C.visit.labels.call} · {PHONE.display}</a>
				<div class="il-menu-deco" aria-hidden="true">{@render sprig()}</div>
			</div>
		{/if}
	</header>

	<main>
		<!-- ============================== HERO ==============================
		     Storybook collage: centred copy over a fan of three photos — an arch
		     in the middle, two tilted photo cards, leaf sprigs. -->
		<section class="il-hero">
			<h1 class="il-sr-only">{C.hero.h1}</h1>
			<div class="il-hero-copy">
				<span class="il-hero-spark" aria-hidden="true">{@render sparkle()}</span>
				<p class="il-eyebrow">{C.hero.eyebrow}</p>
				<p class="il-hero-title" aria-hidden="true">
					<span>{C.hero.line1}</span>
					<em>{C.hero.line2}</em>
				</p>
				<p class="il-hero-sub">{C.hero.sub}</p>
				<div class="il-hero-cta">
					<button class="il-btn il-btn-fill" onclick={() => openBooking()}>{C.book}</button>
					<a class="il-btn" href="#services">{C.hero.view}</a>
				</div>
				<ul class="il-hero-trust">
					<li>
						<a href={LINKS.google} target="_blank" rel="noopener noreferrer">
							<span class="il-stars" aria-hidden="true">★★★★★</span>{C.hero.trust[0]}
						</a>
					</li>
					{#each C.hero.trust.slice(1) as item}
						<li>{item}</li>
					{/each}
				</ul>
			</div>
			<div class="il-hero-collage">
				<div class="il-hero-card left"><img src={IMAGES.details[0]} alt="" /></div>
				<div class="il-hero-arch"><img src={IMAGES.hero} alt={C.hero.imageAlt} fetchpriority="high" /></div>
				<div class="il-hero-card right"><img src={IMAGES.details[2]} alt="" /></div>
				<div class="il-hero-sprig left" aria-hidden="true">{@render sprig()}</div>
				<div class="il-hero-sprig right" aria-hidden="true">{@render sprig()}</div>
			</div>
		</section>

		<!-- ============================== ABOUT (band) ============================== -->
		{@render wave('var(--band)')}
		<section class="il-band il-about" id="about">
			<div class="il-about-blob" aria-hidden="true">{@render clover()}</div>
			<div class="il-about-inner" use:reveal>
				<div class="il-about-media">
					<div class="il-about-card">
						<img src={IMAGES.about} alt={C.about.imageAlt} loading="lazy" />
					</div>
					<div class="il-about-media-sparkle" aria-hidden="true">{@render sparkle()}</div>
				</div>
				<div class="il-about-copy">
					<p class="il-eyebrow il-eyebrow-onband">{C.about.eyebrow}</p>
					<h2 class="il-title il-title-onband">{C.about.title}</h2>
					{#each C.about.paragraphs as p}
						<p class="il-about-p">{p}</p>
					{/each}
					<p class="il-about-quote">{C.about.quote}</p>
					<a class="il-btn il-btn-cream" href="#visit">{C.about.cta}</a>
				</div>
			</div>
			<ul class="il-stats" use:reveal>
				{#each C.about.stats as s}
					<li>
						<span class="il-stat-n">{s.stat}</span>
						<span class="il-stat-l">{s.label}</span>
					</li>
				{/each}
			</ul>
		</section>
		{@render wave('var(--band)', true)}

		<!-- ============================== MARQUEE ============================== -->
		<div class="il-marquee" aria-hidden="true" use:marqueeFill={(n) => (marqueeCopies = n)}>
			<div class="il-marquee-track">
				{#each [0, 1] as half (half)}
					<div class="il-marquee-half">
						{#each { length: marqueeCopies }, i (i)}
							<span>{C.marquee.join('  ✦  ')}&nbsp; ✦ &nbsp;</span>
						{/each}
					</div>
				{/each}
			</div>
		</div>

		<!-- ============================== REVIEWS ============================== -->
		<section class="il-section il-reviews" id="reviews">
			<div class="il-section-head" use:reveal>
				<span class="il-head-spark left" aria-hidden="true">{@render sparkle()}</span>
				<p class="il-eyebrow">{C.reviews.eyebrow}</p>
				<h2 class="il-title">{C.reviews.title}</h2>
				<p class="il-reviews-sub">
					<span class="il-stars" aria-hidden="true">★★★★★</span>
					<a href={LINKS.google} target="_blank" rel="noopener noreferrer">{C.reviews.rating}</a>
				</p>
			</div>
			<!-- one wall: written reviews and still-life photos interleaved
			     (order + tile ratios come from FEED in business.js) -->
			<div class="il-feed" use:reveal>
				{#each FEED as tile (tile.kind + tile.i)}
					{#if tile.kind === 'review'}
						{@const r = REVIEWS[tile.i]}
						{#if r}
							<figure class="il-review">
								{#if r.source === 'google'}
									<span class="il-gmark" title={C.reviews.srGoogle}>
										{@render googleG()}
										<span class="il-sr-only">{C.reviews.srGoogle}</span>
									</span>
								{/if}
								<span class="il-stars il-review-stars" aria-label="Rated 5 out of 5 stars">★★★★★</span>
								<blockquote>{r.text}</blockquote>
								<figcaption>
									<strong>{r.name}</strong>
									{#if r.place}<span>{r.place}</span>{/if}
								</figcaption>
							</figure>
						{/if}
					{:else if IMAGES.details[tile.i]}
						<figure class="il-feed-tile" style="aspect-ratio:{tile.ratio}">
							<img src={IMAGES.details[tile.i]} alt="" loading="lazy" />
							{#if tile.credit}<figcaption class="il-feed-credit">{C.reviews.photoBy(tile.credit)}</figcaption>{/if}
						</figure>
					{/if}
				{/each}
			</div>
			<div class="il-reviews-more" use:reveal>
				<a class="il-btn" href={LINKS.google} target="_blank" rel="noopener noreferrer">{C.reviews.google} ↗</a>
				{#if SOCIAL.instagram}
					<a class="il-btn il-btn-ig" href={SOCIAL.instagram.url} target="_blank" rel="noopener noreferrer">
						<span class="il-btn-glyph">{@render glyph('instagram')}</span>
						{SOCIAL.instagram.handle} ↗
					</a>
				{/if}
			</div>
		</section>

		<!-- ============================== SERVICES (band) ============================== -->
		{@render wave('var(--band)')}
		<section class="il-band il-pricing" id="services">
			<div class="il-section-head" use:reveal>
				<p class="il-eyebrow il-eyebrow-onband">{C.services.eyebrow}</p>
				<h2 class="il-title il-title-onband">{C.services.title}</h2>
			</div>
			<div class="il-price-grid" use:reveal>
				<div class="il-price-card">
					<h3>{C.services.primaryTitle}</h3>
					<ul>
						{#each primaryServices as s (s.id)}
							{@render serviceRow(s)}
						{/each}
					</ul>
				</div>
				<div class="il-price-side">
					<div class="il-price-card">
						<h3>{C.services.secondaryTitle}</h3>
						<ul>
							{#each secondaryServices as s (s.id)}
								{@render serviceRow(s)}
							{/each}
						</ul>
						<p class="il-price-foot">{C.services.ratesNote}</p>
						{#if BOOKING.outcalls}
							<p class="il-price-foot">
								{C.services.outcallsNote}
								<a href="#outcalls">{C.services.outcallsLink} →</a>
							</p>
						{/if}
					</div>
					<button class="il-btn il-btn-cream" onclick={() => openBooking()}>{C.book}</button>
				</div>
			</div>
		</section>
		{@render wave('var(--band)', true)}

		<!-- ============================== VISIT ============================== -->
		<section class="il-section il-visit" id="visit">
			<div class="il-section-head" use:reveal>
				<p class="il-eyebrow">{C.visit.eyebrow}</p>
				<h2 class="il-title">{C.visit.title}</h2>
			</div>
			<div class="il-visit-grid" use:reveal>
				<div class="il-visit-info">
					<address class="il-address">
						{ADDRESS.lines[0]}<br />{ADDRESS.lines[1]}
					</address>
					{#if ADDRESS.unitNote}<p class="il-address-note">{ADDRESS.unitNote}</p>{/if}

					<ul class="il-contact-list">
						<li>
							<span class="il-contact-label">{C.visit.labels.call}</span>
							<a href={PHONE.tel}>{PHONE.display}</a>
						</li>
						{#if PHONE.whatsapp}
							<li>
								<span class="il-contact-label">{C.visit.labels.whatsapp}</span>
								<a href={PHONE.whatsapp} target="_blank" rel="noopener noreferrer">{PHONE.display}</a>
							</li>
						{/if}
						{#if SOCIAL.instagram}
							<li>
								<span class="il-contact-label">{C.visit.labels.instagram}</span>
								<a href={SOCIAL.instagram.url} target="_blank" rel="noopener noreferrer">{SOCIAL.instagram.handle}</a>
							</li>
						{/if}
					</ul>

					<div class="il-hours">
						<h3>{C.visit.hoursTitle}</h3>
						<table>
							<tbody>
								{#each hoursRows as row}
									<tr><td>{row.day}</td><td>{row.time}</td></tr>
								{/each}
							</tbody>
						</table>
						<p class="il-hours-note">{HOURS_NOTE}</p>
					</div>

					{#if ADDRESS.transit}<p class="il-transit">{ADDRESS.transit}</p>{/if}

					<div class="il-visit-cta">
						<button class="il-btn il-btn-fill" onclick={() => openBooking()}>{C.visit.bookOnline}</button>
						<a class="il-btn" href={PHONE.tel}>{C.visit.call}</a>
					</div>
				</div>

				<div class="il-visit-map">
					<div class="il-map-frame">
						<iframe
							title="Map — {NAME}, {ADDRESS.oneLine}"
							src={LINKS.mapEmbed}
							loading="lazy"
							referrerpolicy="no-referrer-when-downgrade"
						></iframe>
					</div>
					<a class="il-map-directions" href={LINKS.directions} target="_blank" rel="noopener noreferrer">
						{C.visit.directions} ↗
					</a>
					<div class="il-map-sparkle" aria-hidden="true">{@render sparkle()}</div>
				</div>
			</div>
		</section>

		{#if BOOKING.outcalls}
			<!-- ============================== OUT-CALLS ============================== -->
			<section class="il-offer-band" id="outcalls">
				<div class="il-offer-squiggle" aria-hidden="true">{@render squiggle()}</div>
				<div class="il-offer" use:reveal>
					<div class="il-offer-media">
						<img src={IMAGES.outcalls} alt={C.outcalls.imageAlt} loading="lazy" />
					</div>
					<div class="il-offer-copy">
						<p class="il-eyebrow">{C.outcalls.eyebrow}</p>
						<h2 class="il-title il-offer-title">{C.outcalls.title}</h2>
						<p class="il-offer-body">{C.outcalls.body}</p>
						<ul class="il-offer-perks">
							{#each C.outcalls.perks as perk}
								<li><span class="il-perk-mark" aria-hidden="true">✦</span>{perk}</li>
							{/each}
						</ul>
						<div class="il-offer-cta">
							<button class="il-btn il-btn-fill" onclick={() => openBooking('', 'outcall')}>{C.outcalls.claim}</button>
							{#if PHONE.whatsapp}
								<a class="il-btn" href={PHONE.whatsapp} target="_blank" rel="noopener noreferrer">{C.outcalls.whatsapp} ↗</a>
							{/if}
						</div>
						<p class="il-offer-reassure">{C.outcalls.reassurance}</p>
					</div>
				</div>
			</section>
		{/if}
	</main>

	<!-- ============================== FOOTER (band) ============================== -->
	{@render wave('var(--band)')}
	<footer class="il-footer">
		<div class="il-footer-brand">
			<span class="il-footer-logo">
				<span class="il-mark il-mark-lg" style={markStyle} aria-hidden="true"></span>
				<span class="il-footer-wordmark">{@render wordmark()}<span class="il-sr-only">{NAME}</span></span>
			</span>
			<span class="il-footer-tagline">{C.footer.tagline}</span>
		</div>

		<div class="il-footer-grid">
			<div class="il-footer-col">
				<h3>{C.footer.servicesTitle}</h3>
				<ul>
					{#each SERVICES as s (s.id)}
						<li><a href="#services">{s.name}</a></li>
					{/each}
				</ul>
			</div>
			<div class="il-footer-col">
				<h3>{C.footer.studioTitle}</h3>
				<ul>
					{#each shown(C.footer.studio) as link}
						<li><a href={link.href}>{link.label}</a></li>
					{/each}
				</ul>
			</div>
			<div class="il-footer-col">
				<h3>{C.footer.visitTitle}</h3>
				<address>
					{ADDRESS.lines[0]}<br />
					{ADDRESS.lines[1]}<br />
					<a href={PHONE.tel}>{PHONE.display}</a>
					{#if SOCIAL.instagram}
						<br /><a href={SOCIAL.instagram.url} target="_blank" rel="noopener noreferrer">{SOCIAL.instagram.handle}</a>
					{/if}
				</address>
			</div>
			<div class="il-footer-col">
				<h3>{C.footer.hoursTitle}</h3>
				<dl class="il-footer-hours">
					{#each hoursRows as row}
						<dt>{row.day}</dt>
						<dd>{row.time}</dd>
					{/each}
				</dl>
				<p class="il-footer-note">{HOURS_NOTE}</p>
			</div>
		</div>

		<div class="il-footer-social">
			{#each Object.entries(SOCIAL) as [key, s] (key)}
				<a href={s.url} target="_blank" rel="noopener noreferrer" aria-label="{s.label} — {s.handle}">
					{@render glyph(key)}
				</a>
			{/each}
			{#if PHONE.whatsapp}
				<a href={PHONE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp — {PHONE.display}">
					{@render glyph('whatsapp')}
				</a>
			{/if}
			<a href={LINKS.google} target="_blank" rel="noopener noreferrer" aria-label="Google reviews">
				{@render googleG()}
			</a>
		</div>

		<div class="il-footer-legal">
			<p>{C.footer.legal}</p>
			{#if C.footer.disclaimer}<p class="il-footer-disclaimer">{C.footer.disclaimer}</p>{/if}
		</div>
	</footer>
</div>

<style>
	/* =====================================================================
	   Illustrative — scoped design system, namespaced il-*. Warm storybook
	   studio: paper background, wave bands, accent doodles, chunky
	   soft-serif display (Fraunces), rounded imagery, sparkle, leaf and
	   clover doodles, a marquee strip, and a band-coloured wave-top footer.
	   Palette + type tokens live on :root in app.css (the booking modal
	   shares them); only page-layout tokens are set here.
	   ===================================================================== */
	.il-page {
		--rail: clamp(20px, 4.5vw, 64px);
		--maxw: 1240px;

		font-family: var(--body);
		font-size: 15px;
		font-weight: 400;
		line-height: 1.85;
		color: var(--ink);
		background: var(--paper);
	}

	.il-page :global(::selection) {
		background: color-mix(in srgb, var(--band) 30%, transparent);
	}
	.il-page a:focus-visible,
	.il-page button:focus-visible {
		outline: 2px dashed var(--brand);
		outline-offset: 3px;
		border-radius: 4px;
	}

	.il-sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		margin: -1px;
		padding: 0;
		overflow: hidden;
		clip: rect(0 0 0 0);
		white-space: nowrap;
		border: 0;
	}

	/* ---------- shared type ---------- */
	.il-eyebrow {
		font-family: var(--body);
		font-size: 11.5px;
		font-weight: 600;
		letter-spacing: 0.26em;
		text-transform: uppercase;
		color: var(--brand);
		margin: 0 0 14px;
	}
	.il-eyebrow-onband {
		color: var(--on-band);
	}
	.il-title {
		font-family: var(--display);
		font-weight: 520;
		font-size: clamp(32px, 4.4vw, 54px);
		line-height: 1.12;
		letter-spacing: 0.005em;
		color: var(--brand);
		margin: 0 0 16px;
	}
	.il-title-onband {
		color: var(--on-band);
	}
	.il-section {
		padding: clamp(70px, 9vw, 118px) var(--rail);
	}
	.il-section-head {
		position: relative;
		max-width: var(--maxw);
		margin: 0 auto clamp(30px, 4vw, 54px);
		text-align: center;
	}
	.il-head-spark {
		position: absolute;
		top: -12px;
		right: clamp(0px, 7vw, 110px);
		width: clamp(26px, 2.8vw, 38px);
		color: var(--accent);
		transform: rotate(8deg);
	}
	.il-head-spark.left {
		right: auto;
		left: clamp(0px, 7vw, 110px);
		color: var(--doodle);
		transform: rotate(-10deg) scaleX(-1);
	}
	.il-head-spark :global(svg) {
		width: 100%;
	}
	.il-section-head .il-title {
		margin-bottom: 10px;
	}
	.il-page :global([id]) {
		scroll-margin-top: 108px;
	}

	/* ---------- wave band edges ---------- */
	.il-wave {
		line-height: 0;
		background: var(--paper);
	}
	.il-wave svg {
		display: block;
		width: 100%;
		height: clamp(34px, 6vw, 84px);
	}
	.il-wave.flip svg {
		transform: scaleY(-1);
	}
	.il-band {
		background: var(--band);
		color: var(--on-band);
		padding: clamp(30px, 4vw, 56px) var(--rail);
		position: relative;
		overflow: hidden;
	}

	/* ---------- buttons: soft pill ---------- */
	.il-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.55em;
		font-family: var(--body);
		font-size: 11.5px;
		font-weight: 600;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: var(--brand);
		background: transparent;
		border: 1.5px solid var(--brand);
		border-radius: 999px;
		padding: 14px 28px;
		cursor: pointer;
		white-space: nowrap;
		text-decoration: none;
		transition:
			background-color 0.22s var(--ease),
			color 0.22s var(--ease),
			border-color 0.22s var(--ease),
			transform 0.22s var(--ease);
	}
	.il-btn:hover {
		background: var(--brand);
		color: var(--on-band);
		transform: translateY(-2px);
	}
	.il-btn-fill {
		background: var(--brand);
		color: var(--on-band);
	}
	.il-btn-fill:hover {
		background: var(--brand-dark);
		border-color: var(--brand-dark);
	}
	.il-btn-cream {
		color: var(--on-band);
		border-color: var(--on-band);
	}
	.il-btn-cream:hover {
		background: var(--on-band);
		color: var(--brand);
	}
	.il-btn-sm {
		padding: 11px 22px;
		font-size: 10.5px;
	}

	/* ================================================================
	   ANNOUNCEMENT BAR
	   ================================================================ */
	.il-announce {
		position: relative;
		background: var(--brand);
		color: var(--on-band);
		text-align: center;
		padding: 9px 52px;
		font-size: 12.5px;
		letter-spacing: 0.04em;
	}
	.il-announce-short {
		display: none;
	}
	.il-announce p {
		margin: 0;
		line-height: 1.5;
	}
	.il-announce a {
		margin-left: 1em;
		color: inherit;
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	.il-announce-x {
		position: absolute;
		top: 50%;
		right: 14px;
		transform: translateY(-50%);
		width: 30px;
		height: 30px;
		display: flex;
		align-items: center;
		justify-content: center;
		color: inherit;
		opacity: 0.75;
		border-radius: 50%;
	}
	.il-announce-x:hover {
		opacity: 1;
		background: color-mix(in srgb, var(--on-band) 15%, transparent);
	}
	.il-announce-x svg {
		width: 14px;
		height: 14px;
	}

	/* ================================================================
	   HEADER
	   ================================================================ */
	.il-header {
		position: sticky;
		top: 0;
		z-index: 900;
		background: transparent;
		border-bottom: 1px solid transparent;
		transition:
			background-color 0.35s var(--ease),
			border-color 0.35s;
	}
	.il-header:global(.scrolled) {
		background: color-mix(in srgb, var(--paper) 92%, transparent);
		backdrop-filter: blur(10px) saturate(1.1);
		-webkit-backdrop-filter: blur(10px) saturate(1.1);
		border-color: color-mix(in srgb, var(--brand) 22%, transparent);
	}
	.il-header-inner {
		max-width: 1400px;
		margin: 0 auto;
		padding: 12px var(--rail);
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		gap: 18px;
	}
	.il-nav {
		display: flex;
		align-items: center;
		gap: clamp(14px, 1.8vw, 26px);
		justify-self: start;
	}
	.il-nav a {
		font-size: 12px;
		font-weight: 500;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--ink);
		text-decoration: none;
		transition: color 0.2s;
	}
	.il-nav a:hover {
		color: var(--brand);
		text-decoration: underline wavy var(--brand) 1.5px;
		text-underline-offset: 6px;
	}
	.il-logo {
		display: inline-flex;
		align-items: center;
		gap: 12px;
		color: var(--ink);
		text-decoration: none;
		justify-self: center;
	}
	/* the logo mark — one SVG used as a mask, so the gradient here and the
	   light footer version share a file */
	.il-mark {
		display: block;
		flex: none;
		width: 38px;
		aspect-ratio: 1;
		background: var(--brand-gradient);
		-webkit-mask: var(--mark) center / contain no-repeat;
		mask: var(--mark) center / contain no-repeat;
	}
	.il-mark-lg {
		width: clamp(52px, 5.4vw, 64px);
		background: var(--on-band);
	}
	/* two-line lockup: the name in wide Didone capitals over a small tracked
	   line, both the same width. Both lines scale from this font-size
	   (1em = the small line). */
	.il-wordmark {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.85em;
		font-size: 7.5px;
		line-height: 1;
		white-space: nowrap;
	}
	.il-wordmark-name {
		font-family: var(--wordmark);
		font-weight: 500;
		font-size: 4em;
		/* capitals only, so trim the line box to them */
		line-height: 0.74;
		letter-spacing: 0.22em;
		/* trailing tracking would push the name off-centre */
		margin-right: -0.22em;
		text-transform: uppercase;
		color: var(--brand);
	}
	/* tracked out to span the name */
	.il-wordmark-sub {
		font-family: var(--body);
		font-weight: 500;
		letter-spacing: 0.58em;
		margin-right: -0.58em;
		text-transform: uppercase;
		color: var(--accent-deep);
	}
	.il-header-right {
		display: flex;
		align-items: center;
		gap: clamp(10px, 1.4vw, 20px);
		justify-self: end;
	}
	.il-header-phone {
		font-size: 12.5px;
		font-weight: 600;
		letter-spacing: 0.06em;
		color: var(--brand);
		white-space: nowrap;
		text-decoration: underline;
		text-decoration-color: color-mix(in srgb, var(--brand) 30%, transparent);
		text-underline-offset: 5px;
	}
	.il-header-phone:hover {
		text-decoration-color: var(--accent);
	}
	.il-book-short {
		display: none;
	}
	.il-hamburger {
		display: none;
		width: 42px;
		height: 42px;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 6px;
	}
	.il-hamburger span {
		display: block;
		width: 22px;
		height: 2px;
		border-radius: 2px;
		background: var(--brand);
		transition:
			transform 0.3s var(--ease),
			opacity 0.3s;
	}
	.nav-open .il-hamburger span:nth-child(1) {
		transform: translateY(8px) rotate(45deg);
	}
	.nav-open .il-hamburger span:nth-child(2) {
		opacity: 0;
	}
	.nav-open .il-hamburger span:nth-child(3) {
		transform: translateY(-8px) rotate(-45deg);
	}

	/* full-screen mobile menu (fixed under the sticky bar) */
	.il-menu {
		position: fixed;
		inset: 0;
		z-index: -1;
		background: var(--paper);
		padding: 130px var(--rail) 48px;
		display: flex;
		flex-direction: column;
		gap: 30px;
		overflow-y: auto;
	}
	.il-menu nav {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.il-menu nav a {
		font-family: var(--display);
		font-size: clamp(32px, 8vw, 44px);
		font-weight: 540;
		color: var(--brand);
		text-decoration: none;
		line-height: 1.3;
	}
	.il-menu nav a:hover {
		color: var(--accent-deep);
	}
	.il-menu-phone {
		align-self: flex-start;
		font-size: 13px;
		font-weight: 600;
		letter-spacing: 0.1em;
		color: var(--on-band);
		background: var(--brand);
		padding: 11px 22px;
		border-radius: 999px;
	}
	.il-menu-deco {
		width: 54px;
		color: var(--doodle);
		margin-top: auto;
	}
	.il-menu-deco :global(svg) {
		width: 100%;
	}

	/* ================================================================
	   HERO — storybook collage
	   ================================================================ */
	.il-hero {
		position: relative;
		padding: clamp(24px, 3.6vw, 48px) var(--rail) clamp(52px, 6vw, 84px);
		text-align: center;
	}
	.il-hero-copy {
		position: relative;
		max-width: 980px;
		margin: 0 auto;
	}
	.il-hero-title {
		font-family: var(--display);
		font-weight: 600;
		font-size: clamp(42px, 5.4vw, 76px);
		line-height: 0.98;
		letter-spacing: -0.012em;
		color: var(--brand);
		margin: 0 0 18px;
	}
	.il-hero-title em {
		font-style: italic;
		font-weight: 500;
		color: var(--accent);
	}
	.il-hero-sub {
		font-size: clamp(15px, 1.25vw, 16.5px);
		line-height: 1.8;
		max-width: 56ch;
		margin: 0 auto 26px;
	}
	.il-hero-cta {
		display: flex;
		justify-content: center;
		gap: 14px;
		flex-wrap: wrap;
	}
	.il-hero-trust {
		list-style: none;
		display: flex;
		justify-content: center;
		flex-wrap: wrap;
		gap: 6px 18px;
		margin: 20px 0 0;
		padding: 0;
		font-size: 12.5px;
		color: var(--ink-soft);
	}
	.il-hero-trust li {
		display: inline-flex;
		align-items: center;
		gap: 8px;
	}
	.il-hero-trust li + li::before {
		content: '✦';
		font-size: 9px;
		color: var(--accent);
	}
	.il-hero-trust a {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		color: inherit;
		text-decoration: underline;
		text-decoration-color: color-mix(in srgb, var(--brand) 30%, transparent);
		text-underline-offset: 4px;
	}
	.il-hero-trust a:hover {
		color: var(--brand);
	}
	.il-hero-trust .il-stars {
		font-size: 12px;
		letter-spacing: 0.12em;
	}
	.il-hero-spark {
		position: absolute;
		top: -8px;
		right: 3%;
		width: 36px;
		color: var(--accent);
		transform: rotate(10deg);
	}
	.il-hero-collage {
		position: relative;
		max-width: 1000px;
		height: clamp(250px, 26vw, 330px);
		margin: clamp(30px, 3.6vw, 46px) auto 0;
	}
	.il-hero-arch {
		position: absolute;
		z-index: 2;
		left: 50%;
		bottom: 0;
		width: 50%;
		height: 100%;
		transform: translateX(-50%);
		border-radius: 999px 999px 26px 26px;
		overflow: hidden;
		background: var(--paper-2);
		box-shadow: 0 30px 56px -34px color-mix(in srgb, var(--shadow) 60%, transparent);
	}
	.il-hero-card {
		position: absolute;
		z-index: 1;
		bottom: 4%;
		width: 22%;
		aspect-ratio: 4 / 5;
		padding: 9px;
		background: var(--card);
		border-radius: 20px;
		box-shadow: 0 22px 44px -26px color-mix(in srgb, var(--shadow) 55%, transparent);
	}
	.il-hero-arch img,
	.il-hero-card img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.il-hero-arch img {
		object-position: 60% center;
	}
	.il-hero-card img {
		border-radius: 13px;
	}
	.il-hero-card.left {
		left: 8%;
		rotate: -7deg;
	}
	.il-hero-card.right {
		right: 8%;
		rotate: 6deg;
	}
	.il-hero-sprig {
		position: absolute;
		z-index: 3;
		top: 6%;
		width: 74px;
		color: var(--accent);
	}
	.il-hero-sprig.left {
		left: 0;
		transform: rotate(-24deg);
	}
	.il-hero-sprig.right {
		right: 0;
		transform: scaleX(-1) rotate(-24deg);
	}
	.il-hero-spark :global(svg),
	.il-hero-sprig :global(svg) {
		width: 100%;
	}

	/* ================================================================
	   ABOUT — wave band
	   ================================================================ */
	.il-about-blob {
		position: absolute;
		top: -30px;
		left: -60px;
		width: clamp(180px, 20vw, 300px);
		color: color-mix(in srgb, var(--on-band) 12%, transparent);
		pointer-events: none;
	}
	.il-about-blob :global(svg) {
		width: 100%;
	}
	.il-about-inner {
		max-width: var(--maxw);
		margin: 0 auto;
		display: grid;
		grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
		gap: clamp(34px, 5vw, 72px);
		align-items: center;
		position: relative;
	}
	.il-about-media {
		position: relative;
	}
	.il-about-card {
		background: var(--card);
		border-radius: 24px;
		padding: 12px;
		transform: rotate(-2deg);
		box-shadow: 0 24px 50px -24px color-mix(in srgb, var(--shadow) 55%, transparent);
	}
	.il-about-card img {
		display: block;
		width: 100%;
		aspect-ratio: 4 / 4.6;
		object-fit: cover;
		border-radius: 16px;
		background: var(--paper-2);
	}
	.il-about-media-sparkle {
		position: absolute;
		top: -26px;
		right: -18px;
		width: 44px;
		color: var(--doodle);
		transform: rotate(12deg);
	}
	.il-about-media-sparkle :global(svg) {
		width: 100%;
	}
	.il-about-copy .il-title {
		font-size: clamp(28px, 3.6vw, 44px);
	}
	.il-about-p {
		color: var(--on-band-soft);
		font-size: 14.5px;
		margin: 0 0 14px;
		max-width: 60ch;
	}
	.il-about-quote {
		font-family: var(--display);
		font-style: italic;
		font-size: clamp(19px, 2.2vw, 25px);
		line-height: 1.4;
		color: var(--accent-light);
		margin: 22px 0 26px;
	}
	.il-stats {
		max-width: var(--maxw);
		margin: clamp(38px, 5vw, 60px) auto 0;
		padding: clamp(24px, 3vw, 36px) 0 0;
		border-top: 1px solid color-mix(in srgb, var(--on-band) 30%, transparent);
		list-style: none;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 18px;
		text-align: center;
	}
	.il-stat-n {
		display: block;
		font-family: var(--display);
		font-size: clamp(26px, 3.2vw, 40px);
		font-weight: 560;
		color: var(--on-band);
		line-height: 1.15;
	}
	.il-stat-l {
		font-size: 11px;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--on-band-soft);
	}

	/* ================================================================
	   MARQUEE
	   ================================================================ */
	.il-marquee {
		overflow: hidden;
		background: var(--tint);
		padding: 13px 0;
	}
	.il-marquee-track {
		display: flex;
		width: max-content;
		/* --il-marquee-dur is measured on mount (see marqueeFill) so the strip
		   holds one speed at any width; the fallback covers the first paint */
		animation: il-marquee var(--il-marquee-dur, 36s) linear infinite;
	}
	@media (prefers-reduced-motion: reduce) {
		.il-marquee-track {
			animation: none;
		}
	}
	.il-marquee-half {
		display: flex;
		flex: none;
	}
	.il-marquee span {
		white-space: nowrap;
		font-family: var(--display);
		font-size: 15px;
		font-weight: 540;
		color: var(--brand);
	}
	@keyframes il-marquee {
		to {
			transform: translateX(-50%);
		}
	}

/* ================================================================
	   SERVICES — band with light menu cards
	   ================================================================ */
	.il-price-grid {
		max-width: var(--maxw);
		margin: 0 auto;
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
		gap: clamp(22px, 3vw, 40px);
		align-items: start;
	}
	.il-price-card {
		background: var(--card);
		border-radius: 26px;
		padding: clamp(26px, 3.4vw, 44px);
		box-shadow: 0 24px 50px -28px color-mix(in srgb, var(--shadow) 55%, transparent);
	}
	.il-price-card h3 {
		font-family: var(--display);
		font-size: clamp(20px, 2.2vw, 25px);
		font-weight: 560;
		color: var(--brand);
		margin: 0 0 18px;
	}
	.il-price-card ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.il-price-card li {
		display: flex;
		align-items: baseline;
		gap: 10px;
		padding: 11px 0;
	}
	.il-price-card li + li {
		border-top: 1px dashed color-mix(in srgb, var(--ink) 18%, transparent);
	}
	.il-price-name {
		font-size: 13.5px;
		font-weight: 500;
		color: var(--ink);
		line-height: 1.5;
	}
	.il-price-note {
		display: block;
		font-size: 11.5px;
		font-weight: 400;
		color: var(--ink-soft);
		margin-top: 2px;
	}
	.il-price-opts {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 2px;
	}
	.il-price-opt {
		display: inline-flex;
		align-items: baseline;
		gap: 8px;
		white-space: nowrap;
	}
	.il-price-min {
		font-size: 11px;
		font-weight: 500;
		letter-spacing: 0.08em;
		color: var(--accent-deep);
	}
	.il-price-foot {
		font-size: 12px;
		line-height: 1.7;
		color: var(--ink-soft);
		margin: 14px 0 0;
	}
	.il-price-foot a {
		color: var(--brand);
		font-weight: 600;
		white-space: nowrap;
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	.il-price-book {
		flex: none;
		font-size: 10.5px;
		font-weight: 600;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--brand);
		padding: 7px 14px;
		border: 1.5px solid color-mix(in srgb, var(--brand) 35%, transparent);
		border-radius: 999px;
		white-space: nowrap;
		transition:
			background-color 0.2s var(--ease),
			color 0.2s var(--ease),
			border-color 0.2s var(--ease);
	}
	.il-price-book:hover {
		background: var(--brand);
		border-color: var(--brand);
		color: var(--on-band);
	}
	.il-price-dots {
		flex: 1;
		border-bottom: 2px dotted color-mix(in srgb, var(--brand) 35%, transparent);
		transform: translateY(-4px);
		min-width: 24px;
	}
	.il-price-val {
		font-family: var(--display);
		font-size: 17px;
		font-weight: 600;
		color: var(--brand);
	}
	.il-price-side {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 24px;
	}
	.il-price-side .il-price-card {
		width: 100%;
	}

	/* ================================================================
	   VISIT / CONTACT
	   ================================================================ */
	.il-visit-grid {
		max-width: var(--maxw);
		margin: 0 auto;
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
		gap: clamp(34px, 5vw, 72px);
		align-items: start;
	}
	.il-address {
		font-family: var(--display);
		font-style: normal;
		font-size: clamp(19px, 2vw, 23px);
		line-height: 1.5;
		color: var(--brand);
		margin: 0 0 6px;
	}
	.il-address-note {
		font-size: 13.5px;
		color: var(--ink-soft);
		margin: 0 0 24px;
	}
	.il-contact-list {
		list-style: none;
		margin: 0 0 26px;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.il-contact-list li {
		display: flex;
		align-items: baseline;
		gap: 14px;
		font-size: 14px;
	}
	.il-contact-label {
		flex: none;
		width: 108px;
		font-size: 10.5px;
		font-weight: 600;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--accent-deep);
	}
	.il-contact-list a {
		color: var(--ink);
		text-decoration: underline;
		text-decoration-color: color-mix(in srgb, var(--brand) 35%, transparent);
		text-underline-offset: 4px;
	}
	.il-contact-list a:hover {
		color: var(--brand);
	}
	.il-hours h3 {
		font-family: var(--display);
		font-size: 19px;
		font-weight: 560;
		color: var(--brand);
		margin: 0 0 10px;
	}
	.il-hours table {
		border-collapse: collapse;
		font-size: 13.5px;
		margin-bottom: 10px;
	}
	.il-hours td {
		padding: 4px 0;
	}
	.il-hours td:first-child {
		padding-right: 32px;
		color: var(--ink-soft);
	}
	.il-hours-note {
		font-size: 13px;
		color: var(--ink-soft);
		max-width: 46ch;
		margin: 0 0 20px;
	}
	.il-transit {
		font-size: 13px;
		color: var(--ink-soft);
		max-width: 52ch;
		margin: 0 0 28px;
		padding-top: 16px;
		border-top: 1px dashed color-mix(in srgb, var(--brand) 30%, transparent);
	}
	.il-visit-cta {
		display: flex;
		gap: 14px;
		flex-wrap: wrap;
	}
	.il-visit-map {
		position: relative;
	}
	.il-map-frame {
		border-radius: 26px;
		overflow: hidden;
		background: var(--paper-2);
		box-shadow: 0 26px 54px -30px color-mix(in srgb, var(--shadow) 40%, transparent);
	}
	.il-map-frame iframe {
		display: block;
		width: 100%;
		aspect-ratio: 4 / 3.4;
		border: 0;
		filter: saturate(0.5) contrast(0.95) brightness(1.02);
	}
	.il-map-directions {
		display: inline-block;
		margin-top: 16px;
		font-size: 12px;
		font-weight: 600;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--brand);
		text-decoration: underline;
		text-underline-offset: 5px;
	}
	.il-map-sparkle {
		position: absolute;
		top: -24px;
		right: -14px;
		width: 44px;
		color: var(--doodle);
		transform: rotate(-8deg);
	}
	.il-map-sparkle :global(svg) {
		width: 100%;
	}

	/* ================================================================
	   REVIEWS WALL — written reviews + still-life photos in one mixed
	   feed. CSS multi-column rather than grid: tiles keep their own
	   heights, so the wall stays ragged and collage-like instead of ruled
	   into rows.
	   ================================================================ */

	.il-reviews-sub {
		display: inline-flex;
		align-items: baseline;
		gap: 10px;
		font-size: 13px;
		color: var(--ink-soft);
		margin: 4px 0 0;
	}
	.il-reviews-sub a {
		color: inherit;
		text-decoration: underline;
		text-decoration-color: color-mix(in srgb, var(--brand) 30%, transparent);
		text-underline-offset: 4px;
	}
	.il-reviews-sub a:hover {
		color: var(--brand);
	}
	.il-stars {
		color: var(--accent);
		letter-spacing: 0.2em;
	}
	.il-feed {
		max-width: var(--maxw);
		margin: 0 auto;
		columns: 4;
		column-gap: clamp(14px, 1.9vw, 26px);
	}
	.il-feed > * {
		break-inside: avoid;
		margin-bottom: clamp(14px, 1.9vw, 26px);
	}
	/* the hand-placed tilt applies to every tile kind, not just the cards */
	.il-feed > :nth-child(odd) {
		rotate: -0.4deg;
	}
	.il-feed > :nth-child(even) {
		rotate: 0.4deg;
	}
	.il-review {
		position: relative;
		margin: 0;
		background: var(--card);
		border: 1px solid color-mix(in srgb, var(--brand) 14%, transparent);
		border-radius: 22px;
		padding: 26px 26px 22px;
		box-shadow: 0 20px 44px -30px color-mix(in srgb, var(--shadow) 35%, transparent);
		display: flex;
		flex-direction: column;
		transition:
			transform 0.3s var(--ease),
			box-shadow 0.3s var(--ease);
	}
	.il-review:hover {
		transform: translateY(-5px);
		box-shadow: 0 28px 52px -30px color-mix(in srgb, var(--shadow) 45%, transparent);
	}
	.il-gmark {
		position: absolute;
		top: 20px;
		right: 20px;
		width: 18px;
		height: 18px;
	}
	.il-gmark svg {
		width: 100%;
		height: 100%;
	}
	.il-review-stars {
		font-size: 13px;
		margin-bottom: 12px;
	}
	.il-review blockquote {
		margin: 0 0 16px;
		font-size: 13.8px;
		line-height: 1.8;
	}
	.il-review figcaption {
		margin-top: auto;
		display: flex;
		align-items: baseline;
		gap: 10px;
	}
	.il-review figcaption strong {
		font-family: var(--display);
		font-size: 15.5px;
		font-weight: 600;
		color: var(--brand);
	}
	.il-review figcaption span {
		font-size: 11.5px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--ink-soft);
	}
	/* ---------- photo tiles in the wall ---------- */
	.il-feed-tile {
		position: relative;
		display: block;
		margin: 0;
		border-radius: 22px;
		overflow: hidden;
		background: var(--paper-2);
		box-shadow: 0 20px 44px -30px color-mix(in srgb, var(--shadow) 35%, transparent);
		transition:
			transform 0.3s var(--ease),
			box-shadow 0.3s var(--ease);
	}
	.il-feed-tile:hover {
		transform: translateY(-5px);
		box-shadow: 0 28px 52px -30px color-mix(in srgb, var(--shadow) 45%, transparent);
	}
	.il-feed-tile img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.il-feed-credit {
		position: absolute;
		left: 12px;
		bottom: 12px;
		padding: 5px 10px;
		border-radius: 999px;
		font-size: 11px;
		font-weight: 500;
		line-height: 1.2;
		color: var(--on-band);
		background: color-mix(in srgb, var(--shadow) 62%, transparent);
	}
	.il-reviews-more {
		display: flex;
		justify-content: center;
		align-items: center;
		flex-wrap: wrap;
		gap: 14px;
		margin-top: clamp(30px, 4vw, 46px);
	}
	.il-btn-glyph {
		display: inline-flex;
		width: 15px;
		height: 15px;
	}
	.il-btn-glyph :global(svg) {
		width: 100%;
		height: 100%;
	}
	.il-btn-ig {
		text-transform: none;
		letter-spacing: 0.1em;
		font-size: 12.5px;
	}

	/* ================================================================
	   OUT-CALLS — gradient band + big card
	   ================================================================ */
	.il-offer-band {
		position: relative;
		padding: clamp(70px, 9vw, 118px) var(--rail);
		background: linear-gradient(
			180deg,
			var(--paper) 0%,
			var(--tint) 30%,
			var(--tint) 72%,
			var(--paper) 100%
		);
		overflow: hidden;
	}
	.il-offer-squiggle {
		position: absolute;
		top: 40px;
		left: clamp(4px, 2vw, 40px);
		width: clamp(30px, 3.4vw, 48px);
		color: var(--doodle);
		transform: rotate(-6deg);
	}
	.il-offer-squiggle :global(svg) {
		width: 100%;
	}
	.il-offer {
		max-width: var(--maxw);
		margin: 0 auto;
		background: var(--card);
		border-radius: 30px;
		box-shadow: 0 34px 70px -38px color-mix(in srgb, var(--shadow) 50%, transparent);
		display: grid;
		grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
		overflow: hidden;
	}
	.il-offer-media {
		position: relative;
		min-height: 320px;
	}
	.il-offer-media img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.il-offer-copy {
		padding: clamp(30px, 4.4vw, 60px);
	}
	.il-offer-title {
		font-size: clamp(30px, 3.8vw, 46px);
	}
	.il-offer-body {
		font-size: 14.5px;
		max-width: 56ch;
		margin: 0 0 18px;
	}
	.il-offer-perks {
		list-style: none;
		margin: 0 0 26px;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.il-offer-perks li {
		font-size: 12.5px;
		color: var(--ink-soft);
	}
	.il-perk-mark {
		color: var(--accent);
		margin-right: 8px;
	}
	.il-offer-cta {
		display: flex;
		gap: 14px;
		flex-wrap: wrap;
		margin-bottom: 18px;
	}
	.il-offer-reassure {
		font-size: 13px;
		font-weight: 500;
		color: var(--brand);
		margin: 0 0 4px;
	}

	/* ================================================================
	   FOOTER
	   ================================================================ */
	.il-footer {
		background: var(--band);
		color: var(--on-band);
		padding: clamp(40px, 6vw, 72px) var(--rail) 0;
	}
	.il-footer-brand {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 8px;
		text-align: center;
		color: var(--on-band);
		margin-bottom: clamp(36px, 5vw, 56px);
	}
	/* the header's lockup, larger: mark on the left, two lines beside it */
	.il-footer-logo {
		display: flex;
		align-items: center;
		gap: clamp(14px, 1.6vw, 20px);
	}
	.il-footer-wordmark {
		display: block;
	}
	.il-footer-wordmark .il-wordmark {
		font-size: clamp(11px, 1.2vw, 13px);
	}
	.il-footer-wordmark .il-wordmark-sub {
		color: var(--accent-light);
	}
	.il-footer-wordmark .il-wordmark-name {
		color: var(--on-band);
	}
	.il-footer-tagline {
		font-size: 12.5px;
		letter-spacing: 0.14em;
		color: var(--on-band-soft);
	}
	.il-footer-grid {
		max-width: var(--maxw);
		margin: 0 auto;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: clamp(26px, 4vw, 48px);
		padding-bottom: clamp(34px, 4.6vw, 52px);
	}
	.il-footer-col h3 {
		font-family: var(--body);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.26em;
		text-transform: uppercase;
		color: var(--on-band);
		margin: 0 0 14px;
	}
	.il-footer-col ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 7px;
	}
	.il-footer-col a {
		font-size: 13.5px;
		color: var(--on-band-soft);
		text-decoration: none;
		transition: color 0.2s;
	}
	.il-footer-col a:hover {
		color: var(--on-band);
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	.il-footer-col address {
		font-style: normal;
		font-size: 13.5px;
		line-height: 2;
		color: var(--on-band-soft);
	}
	.il-footer-col address a {
		text-decoration: underline;
		text-decoration-color: color-mix(in srgb, var(--on-band) 40%, transparent);
		text-underline-offset: 4px;
	}
	.il-footer-hours {
		display: grid;
		grid-template-columns: auto auto;
		justify-content: start;
		gap: 2px 18px;
		margin: 0 0 10px;
		font-size: 13.5px;
		line-height: 1.8;
	}
	.il-footer-hours dt {
		color: var(--on-band-soft);
	}
	.il-footer-hours dd {
		margin: 0;
		color: var(--on-band);
	}
	.il-footer-note {
		font-size: 12px;
		line-height: 1.7;
		color: var(--on-band-soft);
		margin: 0;
		max-width: 30ch;
	}
	.il-footer-social {
		display: flex;
		justify-content: center;
		gap: 14px;
		padding-bottom: clamp(30px, 4vw, 44px);
	}
	.il-footer-social a {
		width: 42px;
		height: 42px;
		border: 1.5px solid color-mix(in srgb, var(--on-band) 55%, transparent);
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--on-band);
		transition:
			background-color 0.25s,
			color 0.25s,
			border-color 0.25s;
		text-decoration: none;
	}
	.il-footer-social a:hover {
		background: var(--on-band);
		color: var(--brand);
		border-color: var(--on-band);
	}
	.il-footer-social svg {
		width: 19px;
		height: 19px;
	}
	.il-footer-legal {
		border-top: 1px solid color-mix(in srgb, var(--on-band) 28%, transparent);
		max-width: var(--maxw);
		margin: 0 auto;
		padding: 22px 0 30px;
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 8px 26px;
		font-size: 11.5px;
		color: var(--on-band-soft);
	}
	.il-footer-legal p {
		margin: 0;
	}
	.il-footer-disclaimer {
		flex-basis: 100%;
		opacity: 0.75;
	}

	/* ================================================================
	   RESPONSIVE
	   ================================================================ */
	@media (max-width: 1020px) {
		.il-nav {
			display: none;
		}
		.il-hamburger {
			display: flex;
			justify-self: start;
		}
		.il-header-inner {
			grid-template-columns: auto 1fr auto;
		}
		.il-logo {
			justify-self: start;
		}
		.il-price-grid,
		.il-visit-grid,
		.il-about-inner {
			grid-template-columns: 1fr;
		}
		.il-about-media {
			max-width: 420px;
			margin: 0 auto;
		}
		.il-feed {
			columns: 3;
		}
		.il-offer {
			grid-template-columns: 1fr;
		}
		.il-offer-media {
			min-height: 260px;
		}
		.il-footer-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 860px) {
		/* hero collage: the arch and cards take more of a narrow row */
		.il-hero-collage {
			height: clamp(220px, 58vw, 300px);
		}
		.il-hero-arch {
			width: 62%;
		}
		.il-hero-card {
			width: 31%;
		}
		.il-hero-card.left {
			left: 0;
		}
		.il-hero-card.right {
			right: 0;
		}
		.il-hero-sprig {
			top: -12%;
			width: 54px;
		}
		.il-hero-sprig.left {
			left: 2%;
		}
		.il-hero-sprig.right {
			right: 2%;
		}
	}

	@media (max-width: 700px) {
		/* ---------- announcement: one line ---------- */
		.il-announce {
			font-size: 11.5px;
			padding: 8px 44px;
		}
		.il-announce-long {
			display: none;
		}
		.il-announce-short {
			display: inline;
		}
		.il-announce a {
			display: inline-block;
			padding: 4px 2px;
			margin-left: 0.6em;
		}

		/* ---------- header: tight at 360–390px, so trim gaps and widths
		   so the Book button never pushes past the rail ---------- */
		.il-header-inner {
			gap: 10px;
		}
		.il-logo {
			gap: 9px;
		}
		.il-logo .il-wordmark {
			font-size: 7px;
		}
		.il-logo .il-mark {
			width: 32px;
		}
		.il-book-long {
			display: none;
		}
		.il-book-short {
			display: inline;
		}
		.il-header-right {
			gap: 8px;
		}
		/* the number moves into the full-screen menu */
		.il-header-phone {
			display: none;
		}
		.il-btn-sm.il-book {
			padding: 10px 15px;
		}

		/* ---------- hero ---------- */
		.il-hero-title {
			font-size: clamp(38px, 11.4vw, 50px);
		}
		/* "Unwind," / "a little deeper." — never "a little / deeper." */
		.il-hero-title span,
		.il-hero-title em {
			display: block;
		}
		.il-hero-sub {
			font-size: 15px;
			margin-bottom: 22px;
		}
		/* two equal buttons side by side */
		.il-hero-cta {
			gap: 10px;
			flex-wrap: nowrap;
		}
		.il-hero-cta .il-btn {
			flex: 1 1 0;
			padding: 14px 10px;
			letter-spacing: 0.14em;
		}
		.il-hero-trust {
			gap: 4px 14px;
			font-size: 12px;
		}
		.il-hero-trust a {
			padding: 4px 0;
		}

		/* ---------- tighter section rhythm ---------- */
		.il-section {
			padding-top: 56px;
			padding-bottom: 56px;
		}
		.il-about-media {
			max-width: 290px;
		}
		.il-stats {
			grid-template-columns: repeat(2, 1fr);
			gap: 22px 12px;
		}

		/* ---------- reviews: a swipeable row instead of two thin columns ---------- */
		.il-feed {
			columns: auto;
			display: flex;
			gap: 14px;
			overflow-x: auto;
			overscroll-behavior-x: contain;
			scroll-snap-type: x mandatory;
			scroll-padding-inline: var(--rail);
			margin: 0 calc(-1 * var(--rail));
			padding: 8px var(--rail) 22px;
			scrollbar-width: none;
		}
		.il-feed::-webkit-scrollbar {
			display: none;
		}
		.il-feed > * {
			flex: 0 0 80%;
			margin-bottom: 0;
			scroll-snap-align: start;
		}
		/* photos fill the row height instead of keeping their wall ratio */
		.il-feed > .il-feed-tile {
			flex-basis: 64%;
			aspect-ratio: auto !important;
		}
		.il-review {
			padding: 22px 22px 18px;
		}
		.il-review blockquote {
			font-size: 14px;
			line-height: 1.75;
		}
		.il-reviews-more {
			margin-top: 18px;
		}

		/* ---------- services: no leaders, rows centred on the Book pill ---------- */
		.il-price-dots {
			display: none;
		}
		.il-price-card li {
			align-items: center;
			justify-content: space-between;
			gap: 14px;
		}

		/* ---------- out-calls: stacked full-width buttons ---------- */
		.il-offer-cta .il-btn {
			width: 100%;
		}
		.il-map-directions {
			padding: 4px 0;
		}

		/* ---------- footer: two columns instead of one long list ---------- */
		.il-footer-grid {
			grid-template-columns: 1fr 1fr;
			gap: 32px 20px;
			text-align: left;
		}
		.il-footer-col ul {
			align-items: flex-start;
			gap: 2px;
		}
		.il-footer-col a {
			display: inline-block;
			padding: 4px 0;
		}
		.il-footer-hours {
			grid-template-columns: 1fr;
			gap: 0;
		}
		.il-footer-hours dd {
			margin-bottom: 6px;
		}
		.il-footer-legal {
			justify-content: center;
			text-align: center;
		}
	}

	/* touch screens: no hover lifts that stick after a tap */
	@media (hover: none) {
		.il-btn:hover,
		.il-review:hover,
		.il-feed-tile:hover {
			transform: none;
		}
	}
</style>
