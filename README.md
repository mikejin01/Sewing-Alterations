# Sewing Alterations by Margie

One-page website for **Sewing Alterations by Margie**, a clothing alterations
service on Union Street in Flushing, Queens: hemming, bridal and bridesmaid
dresses, fittings and repairs, by appointment. A fully static
**SvelteKit (Svelte 5)** site with a three-step booking dialog, deployed to
**GitHub Pages** at <https://mikejin01.github.io/Sewing-Alterations/>. Built
from the Illustrative template (`demo-template-illustrative`).

**Status: demo.** The business hasn't confirmed its details yet. Search
engines are kept out (`noindex`) and the booking form sends nothing until
launch. What's left to do is listed at the end of
[`docs/content-brief.md`](docs/content-brief.md).

## Run locally

Uses [pnpm](https://pnpm.io) (`corepack enable` if you don't have it):

```bash
pnpm install
pnpm dev           # http://localhost:5173
pnpm build         # static site → ./build
pnpm preview       # serve the build
```

## Where things live

| To change… | Edit |
| --- | --- |
| Business name (also the header/footer wordmark) | [`src/lib/business.js`](src/lib/business.js) — `NAME` |
| Address, phone/WhatsApp, social accounts, Google listing, map links | `business.js` — `ADDRESS`, `PHONE`, `SOCIAL`, `LINKS` |
| Hours (page, footer **and** Google schema) | `business.js` — `HOURS`, `HOURS_NOTE` |
| Services and prices (menu, booking form, footer list) | `business.js` — `SERVICES` (add `prices` per service) |
| Out-calls on or off (section, nav links, booking choice) | `business.js` — `BOOKING.outcalls` |
| Booking slot rules and time zone | `business.js` — `BOOKING` |
| Google rating shown in About + Reviews | `business.js` — `RATING` |
| Reviews and the reviews-wall layout | `business.js` — `REVIEWS`, `FEED` |
| Schema.org business type and description | `business.js` — `SCHEMA` |
| Photos | drop files in `static/assets/images/`, paths in `business.js` — `IMAGES`; sources in [its README](static/assets/images/README.md) |
| Any sentence on the page, SEO title/description, booking-form text | [`src/lib/copy.js`](src/lib/copy.js) |
| Logo mark | `static/assets/brand/logo-mark.svg` (one filled shape, used as a CSS mask); keep the original file in `docs/brand/` |
| Favicon | `static/favicon.svg` — its two colours are hardcoded; match the palette |
| Colours | `:root` tokens in [`src/app.css`](src/app.css) — change values, never names; contrast targets are in the comment there |
| Phone browser-bar colour | `theme-color` in [`src/app.html`](src/app.html) — match `--band` |
| Fonts | the Google Fonts request in `src/app.html` **and** `--display` / `--body` / `--wordmark` in `app.css` |
| Repo name and description | `package.json` — `name`, `description` |
| Layout and section styles | [`src/lib/SitePage.svelte`](src/lib/SitePage.svelte) (markup + scoped `il-*` CSS) |
| Booking form behaviour | [`src/lib/BookingModal.svelte`](src/lib/BookingModal.svelte) |
| What's confirmed, from where, and what's still open | [`docs/content-brief.md`](docs/content-brief.md) |

Every fact is stored once. The page, booking form, footer and JSON-LD schema
are generated from `business.js`, so changing a price or an hours row there
updates every place it appears.

```
src/
  app.html                 document shell, fonts, theme-color, noindex (remove at launch)
  app.css                  reset, palette/type tokens, booking modal styles
  lib/
    business.js            facts: name, address, phone, hours, services, reviews, images → schema
    copy.js                page prose, section by section
    actions.js             reveal-on-scroll, header-scroll, lazy video, input `mask`
    booking.svelte.js      booking modal open/close + preselected service / out-call
    SitePage.svelte        the whole one-page site + its scoped styles
    BookingModal.svelte    booking request form
  routes/                  +layout (mounts the modal), +page (head/SEO + page)
static/assets/brand/       logo mark (SVG, used as a CSS mask so it can be recoloured)
static/assets/images/      photos + their sources (README)
docs/content-brief.md      sources, open questions for the business, before-launch list
CLAUDE.md                  rules for Claude Code sessions
```

## How booking works

Every **Book** button opens a three-step dialog
([`BookingModal.svelte`](src/lib/BookingModal.svelte)):

1. **Service** — pick a service, and *At Margie's* or *Home visit* (only
   when `BOOKING.outcalls` is on).
2. **Date & time** — a week strip (expands to a month) and Morning /
   Afternoon / Evening slots, in the business's time zone
   (`BOOKING.timeZone`).
3. **Your details** — name, phone, email (optional), address (out-calls
   only), notes. Each field is cleaned as the customer types (the `mask`
   action): the phone shows as (xxx) xxx-xxxx and takes digits only.

Picking a service or a time moves on by itself; **Request Appointment** is
the only action button. A summary panel (right on desktop, top on phones)
lets the customer jump back to edit. A service's own Book button skips
straight to step 2.

**Demo: nothing is sent.** There is no booking backend. Slots are generated
from `HOURS` using `BOOKING` in `business.js` (30-minute slots, a fitting
must end by closing, 1 hour notice for same-day, 60 days ahead) — they are
*not* live availability. Submitting shows a thank-you screen, which says it's
a demo and gives the phone number (`COPY.booking.doneDemo`). To take real
requests, send them from `confirm()` in the component (a form service such as
Formspree or Web3Forms → Margie's email, or WhatsApp if her number takes it)
and remove the demo line; or embed a real scheduler (Square Appointments,
Vagaro, Fresha…).

## Deploy to GitHub Pages

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and
deploys on every push to `main`. One-time setup per repo made from the template:

1. **Enable the workflow.** The template repo keeps it disabled. Go to
   **Actions → Deploy to GitHub Pages → Enable workflow**, or run
   `gh workflow enable deploy.yml`.
2. **Turn on Pages.** Go to **Settings → Pages → Build and deployment →
   Source: GitHub Actions**, or run
   `gh api -X POST repos/<owner>/<repo>/pages -f build_type=workflow`.

The base
path (`/<repo>`) is resolved automatically, so the project-page subpath works
without edits. Before launch, work through the list at the end of
[`docs/content-brief.md`](docs/content-brief.md).
