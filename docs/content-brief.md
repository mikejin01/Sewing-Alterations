# Your Business — content brief

What on the site is confirmed, where it came from, and what's still open.
All facts live in `src/lib/business.js`; all sentences in `src/lib/copy.js`.
Sources checked YYYY-MM-DD.

## Setup progress

Ticked by the `start` skill as it goes, so an interrupted setup can resume.
Deleted when setup is done.

- [ ] 1. Survey: GBP link and social accounts collected
- [ ] 2. Gather: facts, reviews and photos pulled; sources logged below
- [ ] 3. Confirm: gaps filled (booking number, out-calls, prices, logo)
- [ ] 4. Content: `business.js`, `copy.js`, photos, logo mark
- [ ] 5. Restyle: palette, fonts, favicon, `theme-color`, wordmark fit
- [ ] 6. Check: build, desktop + phone screenshots, booking test, no placeholders
- [ ] 7. Publish: setup files removed, committed, Pages on, pushed

## Confirmed

| Item | Value | Source |
| --- | --- | --- |
| Name | | Google Business Profile |
| Address | | |
| Phone / text / WhatsApp | | |
| Email | | |
| Hours | | |
| Booking | How they take bookings today (WhatsApp, text, call, a booking app) | |
| Rating | | Google Business Profile |
| Reviews | Which reviews are featured, quoted verbatim ("…" marks a trim), first name + initial | Google Business Profile |
| Services | | |
| Out-calls | Yes / no, and the area covered | |
| Social | | |
| Logo | Original file in `docs/brand/`; mark traced to `static/assets/brand/logo-mark.svg` | |
| Photos | Owner photos or stock — see `static/assets/images/README.md` | |

## Open — ask the business

| Item | Notes |
| --- | --- |
| Prices and session lengths | If none are published, the menu shows a Book button per service and "text for rates". |
| Booking delivery | Confirm opens WhatsApp with the request. Would they rather get requests by email (form service) or use a scheduler with live availability? Confirm the slot rules in `BOOKING`. |

## Review selection

Which reviews were featured and why; which were left out and why.

## Voice

The adjectives the business uses about itself, and where they came from.

## Before launch

- Resolve everything under **Open**.
- Remove `<meta name="robots" content="noindex, nofollow">` from `src/app.html`.
