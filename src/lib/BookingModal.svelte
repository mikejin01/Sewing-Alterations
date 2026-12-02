<script>
	// Booking — three steps, one finishing button:
	//   1. Service (+ studio or out-call)  →  2. Date & time  →  3. Your details
	// Picking a service or a time moves on by itself; "Confirm Booking" is the
	// only action button. The summary panel (right on desktop, top on phones)
	// lets a guest jump back to edit either choice.
	//
	// There is no booking backend: time slots are generated from HOURS in New
	// York time (see BOOKING in business.js), and Confirm opens WhatsApp — the
	// studio's own booking channel — with the whole request filled in. The
	// studio then confirms the time by message. Swap `deliver()` for a form
	// service if they want requests to arrive without the WhatsApp step.
	import { tick, untrack } from 'svelte';
	import { booking, closeBooking } from '$lib/booking.svelte.js';
	import { mask } from '$lib/actions.js';
	import { PHONE, SERVICES, HOURS, BOOKING, serviceById, formatTime } from '$lib/business.js';
	import { COPY } from '$lib/copy.js';

	const C = COPY.booking;
	const S = COPY.services;
	const DAY = 86_400_000;
	const DOW = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
	const groups = [
		{ title: S.primaryTitle, items: SERVICES.filter((s) => s.group === 'primary') },
		{ title: S.secondaryTitle, items: SERVICES.filter((s) => s.group !== 'primary') }
	];

	/* ---------- state ---------- */
	let step = $state(1);
	let serviceId = $state('');
	let where = $state('studio');
	let day = $state(0); // selected date, as a UTC-midnight timestamp
	let slot = $state(-1); // selected start, minutes after midnight
	let weekStart = $state(0);
	let monthStart = $state(0);
	let monthView = $state(false);
	let name = $state('');
	let phone = $state('');
	let email = $state('');
	let address = $state('');
	let notes = $state('');
	let errors = $state({});
	let done = $state(false);
	let waLink = $state('');
	let now = $state(nyNow());
	let heading = $state(null);

	const service = $derived(serviceById(serviceId));

	/* ---------- dates, always in the studio's time zone ---------- */
	function nyNow() {
		const p = Object.fromEntries(
			new Intl.DateTimeFormat('en-US', {
				timeZone: BOOKING.timeZone,
				year: 'numeric',
				month: '2-digit',
				day: '2-digit',
				hour: '2-digit',
				minute: '2-digit',
				hourCycle: 'h23'
			})
				.formatToParts(new Date())
				.map((x) => [x.type, x.value])
		);
		return { day: Date.UTC(+p.year, +p.month - 1, +p.day), minutes: +p.hour * 60 + +p.minute };
	}
	const dow = (d) => new Date(d).getUTCDay();
	const weekOf = (d) => d - dow(d) * DAY;
	const monthOf = (d) => {
		const x = new Date(d);
		return Date.UTC(x.getUTCFullYear(), x.getUTCMonth(), 1);
	};
	const addMonths = (m, n) => {
		const x = new Date(m);
		return Date.UTC(x.getUTCFullYear(), x.getUTCMonth() + n, 1);
	};
	const fmt = (d, opts) => new Date(d).toLocaleDateString('en-US', { timeZone: 'UTC', ...opts });
	const toMin = (hhmm) => {
		const [h, m] = hhmm.split(':').map(Number);
		return h * 60 + m;
	};
	const minLabel = (m) =>
		formatTime(`${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`);

	const lastDay = $derived(now.day + BOOKING.daysAhead * DAY);

	/** start times (minutes) a guest can pick on day `d` */
	function slotsFor(d) {
		if (d < now.day || d > lastDay) return [];
		const h = HOURS.find((row) => row.days.includes(DOW[dow(d)]));
		if (!h) return [];
		const open = toMin(h.opens);
		let close = toMin(h.closes);
		if (close <= open) close += 1440; // closes after midnight
		// a session must end by closing, and starts stay on the same date
		const latest = Math.min(close - BOOKING.sessionMinutes, 1440 - BOOKING.slotMinutes);
		const earliest = d === now.day ? now.minutes + BOOKING.leadMinutes : 0;
		const out = [];
		for (let m = open; m <= latest; m += BOOKING.slotMinutes) if (m >= earliest) out.push(m);
		return out;
	}
	const bookable = (d) => slotsFor(d).length > 0;
	function firstBookable() {
		for (let d = now.day; d <= lastDay; d += DAY) if (bookable(d)) return d;
		return now.day;
	}

	const weekDays = $derived(Array.from({ length: 7 }, (_, i) => weekStart + i * DAY));
	const monthDays = $derived.by(() => {
		const first = monthStart;
		const next = addMonths(first, 1);
		const start = weekOf(first);
		const cells = [];
		for (let d = start; d < next || dow(d) !== 0; d += DAY) cells.push(d);
		return cells;
	});
	const calLabel = $derived(
		fmt(monthView ? monthStart : weekDays.includes(day) ? day : weekStart + 3 * DAY, {
			month: 'short',
			year: 'numeric'
		})
	);
	const canPrev = $derived(monthView ? monthStart > monthOf(now.day) : weekStart > weekOf(now.day));
	const canNext = $derived(monthView ? addMonths(monthStart, 1) <= lastDay : weekStart + 7 * DAY <= lastDay);
	const daySlots = $derived(slotsFor(day));
	const periods = $derived([
		{ label: C.periods.morning, slots: daySlots.filter((m) => m < 720) },
		{ label: C.periods.afternoon, slots: daySlots.filter((m) => m >= 720 && m < 1020) },
		{ label: C.periods.evening, slots: daySlots.filter((m) => m >= 1020) }
	]);
	const dayHeading = $derived(
		(day === now.day ? `${C.today}, ` : day === now.day + DAY ? `${C.tomorrow}, ` : '') +
			fmt(day, { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })
	);
	const whenLabel = $derived(
		slot >= 0 ? `${fmt(day, { weekday: 'short', month: 'short', day: 'numeric' })} · ${minLabel(slot)}` : ''
	);
	const whereLabel = $derived(where === 'outcall' ? C.whereOutcall : C.whereStudio);
	const whereNote = $derived(where === 'outcall' ? C.whereOutcallNote : C.whereStudioNote);
	const priceLabel = $derived(service?.prices?.length ? `from $${Math.min(...service.prices.map((p) => p.price))}` : C.ratesByText);

	/* ---------- opening + steps ---------- */
	$effect(() => {
		if (!booking.open) return;
		const preset = { service: booking.service, where: booking.where };
		// set up without subscribing to the state written here
		untrack(() => {
			now = nyNow();
			serviceId = preset.service;
			where = preset.where;
			day = firstBookable();
			weekStart = weekOf(day);
			monthStart = monthOf(day);
			step = serviceId ? 2 : 1;
		});
		// a class, not body.style — the page's mobile menu owns that one
		document.documentElement.classList.add('bk-lock');
		return () => document.documentElement.classList.remove('bk-lock');
	});
	// each step's heading takes focus, so keyboard and screen-reader users land in it
	$effect(() => {
		step;
		done;
		tick().then(() => heading?.focus());
	});

	function goTo(n) {
		if (n === 1 || (n === 2 && service) || (n === 3 && service && slot >= 0)) step = n;
	}
	function pickService(id) {
		serviceId = id;
		step = 2;
	}
	function pickDay(d) {
		if (!bookable(d)) return;
		day = d;
		slot = -1;
		weekStart = weekOf(d);
		monthStart = monthOf(d);
		monthView = false;
	}
	function pickSlot(m) {
		slot = m;
		step = 3;
	}
	function shift(dir) {
		if (dir < 0 && !canPrev) return;
		if (dir > 0 && !canNext) return;
		if (monthView) monthStart = addMonths(monthStart, dir);
		else weekStart += dir * 7 * DAY;
	}
	function toggleMonth() {
		monthView = !monthView;
		monthStart = monthOf(weekDays.includes(day) ? day : weekStart);
	}

	/* ---------- field formats, applied as the guest types (see `mask`) ---------- */
	// spaces collapsed and never leading, characters matching `bad` removed
	const clean = (v, bad, max) =>
		v.replace(/\s+/g, ' ').replace(bad, '').replace(/ {2,}/g, ' ').replace(/^ /, '').slice(0, max);
	// letters in any script, plus the marks names use: ' ’ - .
	const formatName = (v) => clean(v, /[^\p{L}\p{M} '’.-]/gu, 60);
	// letters, numbers and the punctuation addresses use: # , . ' ’ - / & ( )
	const formatAddress = (v) => clean(v, /[^\p{L}\p{M}\p{N} #,.'’\/&()-]/gu, 120);
	// US numbers: digits only, a leading country-code 1 dropped, shown as (xxx) xxx-xxxx
	function formatPhone(v) {
		const d = v.replace(/\D/g, '').replace(/^1/, '').slice(0, 10);
		if (d.length > 6) return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
		if (d.length > 3) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
		return d && `(${d}`;
	}
	// no spaces, only characters an address can hold, one @, a plain domain after it
	function formatEmail(v) {
		const s = v.replace(/[^\w.!#$%&'*+/=?^`{|}~@-]/g, '').replace(/\.{2,}/g, '.').slice(0, 254);
		const at = s.indexOf('@');
		return at < 0 ? s : s.slice(0, at + 1) + s.slice(at + 1).replace(/[^a-z0-9.-]/gi, '');
	}
	const NOTES_MAX = 500;

	/* ---------- confirm ---------- */
	const EMAIL = /^[^@]+@([a-z0-9-]+\.)+[a-z]{2,}$/i;
	const US_PHONE = /^[2-9]\d{2}[2-9]\d{6}$/; // area code and exchange never start with 0 or 1
	function validate() {
		const e = {};
		if ((name.match(/\p{L}/gu) ?? []).length < 2) e.name = C.errName;
		if (!US_PHONE.test(phone.replace(/\D/g, ''))) e.phone = C.errPhone;
		if (email && !EMAIL.test(email)) e.email = C.errEmail;
		if (where === 'outcall' && (address.trim().length < 5 || !/\p{L}/u.test(address))) e.address = C.errAddress;
		errors = e;
		return Object.keys(e).length === 0;
	}
	function confirm(ev) {
		ev.preventDefault();
		if (!validate()) {
			tick().then(() => document.querySelector('.bk-field.invalid input, .bk-field.invalid textarea')?.focus());
			return;
		}
		const body = C.message({
			service: service.name,
			when: `${fmt(day, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })} at ${minLabel(slot)}`,
			where: where === 'outcall' ? `${C.whereOutcall} — ${address.trim()}` : `${C.whereStudio} (${C.whereStudioNote})`,
			name: name.trim(),
			phone: phone.trim(),
			email: email.trim(),
			notes: notes.trim()
		});
		deliver(body);
		done = true;
	}
	function deliver(body) {
		waLink = `${PHONE.whatsapp}?text=${encodeURIComponent(body)}`;
		window.open(waLink, '_blank', 'noopener');
	}

	function close() {
		closeBooking();
		setTimeout(() => {
			step = 1;
			serviceId = '';
			slot = -1;
			monthView = false;
			done = false;
			errors = {};
			name = phone = email = address = notes = '';
		}, 260);
	}
	const clearError = (k) => errors[k] && (errors = { ...errors, [k]: undefined });
</script>

<svelte:window onkeydown={(e) => booking.open && e.key === 'Escape' && close()} />

<!-- small inline icons -->
{#snippet icon(name)}
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
		{#if name === 'left'}<path d="M19 12H5M11 18l-6-6 6-6" />
		{:else if name === 'right'}<path d="M5 12h14M13 6l6 6-6 6" />
		{:else if name === 'down'}<path d="M6 9l6 6 6-6" />
		{:else if name === 'up'}<path d="M18 15l-6-6-6 6" />
		{:else if name === 'edit'}<path d="M4 20h4L19 9l-4-4L4 16v4ZM13.5 6.5l4 4" />
		{:else if name === 'close'}<path d="M6 6l12 12M18 6L6 18" />
		{:else if name === 'check'}<path d="M5 13l4 4L19 7" />
		{/if}
	</svg>
{/snippet}

{#snippet summary()}
	<div class="bk-sum-card">
		<div class="bk-sum-row">
			<div class="bk-sum-text">
				{#if service}
					<strong>{service.name}</strong>
					<span>{whereLabel} · {whereNote}</span>
				{:else}
					<span class="bk-sum-empty">{C.pickService}</span>
				{/if}
			</div>
			{#if service?.prices.length}<span class="bk-sum-price">{priceLabel}</span>{/if}
			{#if service && step > 1 && !done}
				<button class="bk-edit" onclick={() => goTo(1)} aria-label="{C.edit} {C.steps[0]}">{@render icon('edit')}</button>
			{/if}
		</div>
		{#if service}
			<div class="bk-sum-row">
				<div class="bk-sum-text">
					{#if slot >= 0}
						<strong>{whenLabel}</strong>
						<span>{C.tzShort}</span>
					{:else}
						<span class="bk-sum-empty">{C.pickTime}</span>
					{/if}
				</div>
				{#if slot >= 0 && step > 2 && !done}
					<button class="bk-edit" onclick={() => goTo(2)} aria-label="{C.edit} {C.steps[1]}">{@render icon('edit')}</button>
				{/if}
			</div>
		{/if}
	</div>
{/snippet}

{#if booking.open}
	<div class="modal-backdrop" onclick={(e) => e.target === e.currentTarget && close()} role="presentation">
		<div class="modal bk" role="dialog" aria-modal="true" aria-labelledby="bk-title">
			<!-- ---------- header: back · steps · close ---------- -->
			<header class="bk-head">
				{#if step > 1 && !done}
					<button class="bk-icon-btn" onclick={() => (step -= 1)} aria-label={C.back}>{@render icon('left')}</button>
				{:else}
					<span class="bk-icon-spacer" aria-hidden="true"></span>
				{/if}
				<ol class="bk-steps">
					{#each C.steps as label, i}
						{@const n = i + 1}
						<li class:current={step === n && !done} class:complete={step > n || done}>
							<button onclick={() => goTo(n)} disabled={done || n > step} aria-current={step === n ? 'step' : undefined}>
								<span class="bk-step-n">{#if step > n || done}{@render icon('check')}{:else}{n}{/if}</span>
								<span class="bk-step-l">{label}</span>
							</button>
						</li>
					{/each}
				</ol>
				<button class="bk-icon-btn" onclick={close} aria-label={C.close}>{@render icon('close')}</button>
			</header>

			<div class="bk-body">
				<!-- on phones the empty summary is hidden until a service is picked -->
				<aside class="bk-summary" class:bk-sum-hidden={!service} aria-label={C.summaryTitle}>
					<h4>{C.summaryTitle}</h4>
					{@render summary()}
				</aside>

				<div class="bk-main">
					{#if done}
						<!-- ---------- after Confirm ---------- -->
						<div class="bk-done">
							<div class="bk-done-mark">{@render icon('check')}</div>
							<h3 id="bk-title" tabindex="-1" bind:this={heading}>{C.doneTitle}</h3>
							<p>{C.doneBody}</p>
							<p class="bk-done-fallback">{C.doneFallback} <a href={waLink} target="_blank" rel="noopener noreferrer">{C.doneFallbackLink}</a></p>
						</div>
					{:else if step === 1}
						<!-- ---------- 1 · service ---------- -->
						<h3 id="bk-title" tabindex="-1" bind:this={heading}>{C.serviceTitle}</h3>
						{#if BOOKING.outcalls}
							<fieldset class="bk-where">
								<legend>{C.where}</legend>
								<label class:selected={where === 'studio'}>
									<input type="radio" name="bk-where" value="studio" bind:group={where} />
									<strong>{C.whereStudio}</strong><span>{C.whereStudioNote}</span>
								</label>
								<label class:selected={where === 'outcall'}>
									<input type="radio" name="bk-where" value="outcall" bind:group={where} />
									<strong>{C.whereOutcall}</strong><span>{C.whereOutcallNote}</span>
								</label>
							</fieldset>
						{/if}
						{#each groups as g}
							<p class="bk-group">{g.title}</p>
							<ul class="bk-services">
								{#each g.items as s (s.id)}
									<li>
										<button class="bk-service" class:selected={serviceId === s.id} onclick={() => pickService(s.id)}>
											<span class="bk-service-text">
												<strong>{s.name}</strong>
												<span>{s.note}</span>
											</span>
											<span class="bk-service-price">
												{s.prices.length ? `from $${Math.min(...s.prices.map((p) => p.price))}` : C.ratesByText}
											</span>
											<span class="bk-chev">{@render icon('right')}</span>
										</button>
									</li>
								{/each}
							</ul>
						{/each}
					{:else if step === 2}
						<!-- ---------- 2 · date & time ---------- -->
						<h3 id="bk-title" class="bk-sr" tabindex="-1" bind:this={heading}>{C.dateTitle}</h3>
						<div class="bk-cal-head">
							<p class="bk-month-label" aria-live="polite">{calLabel}</p>
							<div class="bk-arrows">
								<button class="bk-arrow" onclick={() => shift(-1)} disabled={!canPrev} aria-label={monthView ? C.prevMonth : C.prevWeek}>{@render icon('left')}</button>
								<button class="bk-arrow" onclick={() => shift(1)} disabled={!canNext} aria-label={monthView ? C.nextMonth : C.nextWeek}>{@render icon('right')}</button>
							</div>
						</div>
						<div class="bk-cal" class:month={monthView}>
							{#each DOW as d}<span class="bk-dow">{d.slice(0, 3)}</span>{/each}
							{#each monthView ? monthDays : weekDays as d (d)}
								{@const open = bookable(d)}
								{@const other = monthView && monthOf(d) !== monthStart}
								<button
									class="bk-day"
									class:selected={d === day}
									class:past={d < now.day}
									class:other
									disabled={!open}
									onclick={() => pickDay(d)}
									aria-pressed={d === day}
									aria-label={fmt(d, { weekday: 'long', month: 'long', day: 'numeric' })}
								>
									{#if !monthView}<span class="bk-day-dow" aria-hidden="true">{DOW[dow(d)].slice(0, 3)}</span>{/if}
									<span class="bk-day-n">{new Date(d).getUTCDate()}</span>
								</button>
							{/each}
						</div>
						<button class="bk-expand" onclick={toggleMonth} aria-expanded={monthView} aria-label={monthView ? C.showWeek : C.showMonth}>
							{@render icon(monthView ? 'up' : 'down')}
						</button>
						<p class="bk-tz">{C.timezone}</p>
						<h4 class="bk-day-heading">{dayHeading}</h4>
						{#each periods as p}
							<p class="bk-period">{p.label}</p>
							{#if p.slots.length}
								<div class="bk-slots">
									{#each p.slots as m (m)}
										<button class="bk-slot" class:selected={m === slot} onclick={() => pickSlot(m)} aria-pressed={m === slot}>
											{minLabel(m)}
										</button>
									{/each}
								</div>
							{:else}
								<p class="bk-none">{C.noAvailability}</p>
							{/if}
						{/each}
					{:else}
						<!-- ---------- 3 · details ---------- -->
						<h3 id="bk-title" tabindex="-1" bind:this={heading}>{C.detailsTitle}</h3>
						<form id="bk-form" class="bk-form" onsubmit={confirm} novalidate>
							<div class="bk-field full" class:invalid={errors.name}>
								<label for="bk-name">{C.name}</label>
								<input id="bk-name" use:mask={formatName} bind:value={name} oninput={() => clearError('name')} autocomplete="name" autocapitalize="words" spellcheck="false" />
								{#if errors.name}<span class="bk-err">{errors.name}</span>{/if}
							</div>
							<div class="bk-field" class:invalid={errors.phone}>
								<label for="bk-phone">{C.phone}</label>
								<input id="bk-phone" type="tel" inputmode="tel" use:mask={formatPhone} bind:value={phone} oninput={() => clearError('phone')} placeholder={C.phonePlaceholder} autocomplete="tel" />
								{#if errors.phone}<span class="bk-err">{errors.phone}</span>{/if}
							</div>
							<div class="bk-field" class:invalid={errors.email}>
								<label for="bk-email">{C.email}</label>
								<!-- type="text": type="email" has no caret API, which `mask` needs -->
								<input id="bk-email" inputmode="email" use:mask={formatEmail} bind:value={email} oninput={() => clearError('email')} placeholder={C.emailPlaceholder} autocomplete="email" autocapitalize="off" spellcheck="false" />
								{#if errors.email}<span class="bk-err">{errors.email}</span>{/if}
							</div>
							{#if where === 'outcall'}
								<div class="bk-field full" class:invalid={errors.address}>
									<label for="bk-address">{C.address}</label>
									<input id="bk-address" use:mask={formatAddress} bind:value={address} oninput={() => clearError('address')} placeholder={C.addressPlaceholder} autocomplete="street-address" />
									{#if errors.address}<span class="bk-err">{errors.address}</span>{/if}
								</div>
							{/if}
							<div class="bk-field full">
								<label for="bk-notes">{C.notes}</label>
								<textarea id="bk-notes" bind:value={notes} placeholder={C.notesPlaceholder} rows="3" maxlength={NOTES_MAX}></textarea>
								{#if NOTES_MAX - notes.length <= 100}<span class="bk-count" aria-live="polite">{C.notesLeft(NOTES_MAX - notes.length)}</span>{/if}
							</div>
						</form>
					{/if}
				</div>
			</div>

			{#if step === 3 && !done}
				<footer class="bk-foot">
					<p class="bk-fine">{C.fine}</p>
					<button type="submit" form="bk-form" class="btn btn-primary bk-confirm">{C.confirm}</button>
				</footer>
			{/if}
		</div>
	</div>
{/if}
