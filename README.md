# demo-template-illustrative

Starter for a quick one-page demo site built from a business's **Google
Business Profile** and social media — for appointment businesses such as
spas, salons and studios. A fully static **SvelteKit (Svelte 5)** site with a
three-step booking dialog, deployed to **GitHub Pages**.

The design is the **Illustrative** style: paper background, wave bands,
chunky soft-serif type, a photo-collage hero, hand-drawn doodles and a
marquee strip. All colours come from one set of tokens, so a new brand is a
palette swap. Everything on the page is placeholder content until a new site
is set up from it.

## Start a new site

1. Create a repo from this template (GitHub: **Use this template**, or
   `gh repo create <owner>/<New-Business> --template <owner>/demo-template-illustrative --public`)
   and clone it. Public, because GitHub Pages on a free account needs it.
2. Open a **new** Claude Code session in the clone and type **`start`**. It
   asks for the Google Business Profile link and social accounts, fills in
   the content, restyles the page to the brand, checks it, and publishes it.
3. Or by hand: fill in every row of [Where things live](#where-things-live),
   then enable the deploy workflow and turn on Pages (see
   [Deploy](#deploy-to-github-pages)).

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
CLAUDE.md                  rules for Claude Code sessions; "Setup pending" until the site is set up
.claude/skills/start/      the one-time `start` setup (deleted when setup is done)
```

## How booking works

Every **Book** button opens a three-step dialog
([`BookingModal.svelte`](src/lib/BookingModal.svelte)):

1. **Service** — pick a service, and *At the studio* or *Out-call* (only
   when `BOOKING.outcalls` is on).
2. **Date & time** — a week strip (expands to a month) and Morning /
   Afternoon / Evening slots, in the business's time zone
   (`BOOKING.timeZone`).
3. **Your details** — name, phone, email (optional), address (out-calls
   only), notes. Each field is cleaned as the guest types (the `mask`
   action): the phone shows as (xxx) xxx-xxxx and takes digits only.

Picking a service or a time moves on by itself; **Confirm Booking** is the
only action button. A summary panel (right on desktop, top on phones) lets the
guest jump back to edit. A service's own Book button skips straight to step 2.

There is **no booking backend**. Slots are generated from `HOURS` using
`BOOKING` in `business.js` (30-minute slots, a session must end by closing,
1 hour notice for same-day, 60 days ahead) — they are *not* live
availability. Confirm opens WhatsApp to `PHONE` with
the full request filled in; the guest taps send and the studio confirms by
message. To receive requests without the WhatsApp step, replace `deliver()` in
the component with a form service (e.g. Formspree or Web3Forms → the
business's email) or embed a real scheduler (Square Appointments, Vagaro, Fresha…).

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
