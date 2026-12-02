# Sewing Alterations by Margie — content brief

What on the site is confirmed, where it came from, and what's still open.
All facts live in `src/lib/business.js`; all sentences in `src/lib/copy.js`.
Sources checked 2026-12-02.

## Sources

- **GBP:** <https://maps.app.goo.gl/gkQNYJsK6qHLStvCA> (Google place ID
  `0x89c28b3c53d70093:0xd7258ae237aeab8b`)
- **Baam / chinese-newyork.com directory:**
  <https://www.chinese-newyork.com/zh/businesses/sewing-alterations-by-margie--KKJdc>.
  Same address, phone and hours. Its Chinese "about" paragraph is the
  directory's own editorial summary of the reviews, not the business's words.
- **Atly directory:** <https://www.atly.com/location/SewingAlterationsByMargie>.
  An AI summary of the Google reviews; nothing new beyond "appointments are
  required".
- **Social:** none found (web search for the name, address and phone, 2026-12-02).
  One 2023 review says "I found her website and contact on google", so there
  may once have been a website; the GBP has no website now.

## Confirmed

| Item | Value | Source |
| --- | --- | --- |
| Name | Sewing Alterations by Margie | Google Business Profile |
| Category | Clothing alteration service | GBP |
| Address | 25-12 Union St, Flushing, NY 11354 (Queens). Plus code Q5GF+5F. Geo 40.775476, -73.8262575 | GBP (address, map URL); Baam agrees |
| Phone / text / WhatsApp | (718) 216-0910 | GBP; Baam agrees. Whether it takes texts/WhatsApp: see **Open** |
| Email | None published; leave off for now (user, 2026-12-02) | user |
| Hours | Mon–Fri 11 AM–4 PM; Sat 11 AM–2 PM; Sun closed | GBP (checked 2026-12-02); Baam agrees |
| Booking | By appointment, by phone. A review says "Don't forget to make an appointment first!"; the owner replies "you can call me anytime". GBP marks "Online appointments" as **not** offered. **Site (demo):** the booking dialog collects name, phone and notes and shows a thank-you screen; nothing is sent, and the thank-you says so and gives the phone number (user's choice, 2026-12-02) | GBP reviews + About tab; user |
| Rating | 5.0 from 18 Google reviews (16 with text), as of 2026-12-02 | Google Business Profile |
| Reviews | Which reviews are featured, quoted verbatim ("…" marks a trim), first name + initial | Google Business Profile |
| Services | None listed on the GBP. From reviews: dress hemming (incl. dresses with detail near the hem, wide skirts); bridal, bridesmaid and wedding-guest dress alterations; taking in / tightening (waist, torso), shoulder straps, necklines; sleeves (coats, lace sleeves); creating new pieces (a new dress back); repairs (a weightlifting singlet, a mask); pants; even a dog's sweater. Rush jobs: "a few days before a wedding", "1 week before", "same day" | GBP reviews |
| Out-calls | Off on the site (`BOOKING.outcalls = false`) until Margie confirms (user's choice, 2026-12-02). Evidence: GBP About lists "Onsite services"; one review (2023): "love the fact she came to me" | GBP; user |
| Social | None found | Web search 2026-12-02 |
| Logo | None exists (no GBP logo or profile photo). **Site:** a drawn needle-and-thread mark, with "MARGIE" over "SEWING ALTERATIONS" beside it (user's choice, 2026-12-02) | GBP; user |
| Photos | The GBP has **no owner photos** (no "By owner" tab). All 6 photos are customer uploads (Gloria E, Kimarie Yap, Sarah Su) of themselves in their altered dresses; the photo the user sent is one of Gloria E's. **Site:** stock for the hero arch, About and out-calls; the hero side cards and reviews-wall photos are 4 of these customer photos (Gloria E., Sarah Su, Kimarie Yap ×2), credited on the wall, used for the demo at the user's request (2026-12-02); Gloria's photo with her baby left out. See `static/assets/images/README.md` | GBP |

## Open — ask the business

| Item | Notes |
| --- | --- |
| Prices and session lengths | None published. Reviews only say "very reasonable". The menu shows "Quote by phone" and a Book button per service. |
| Booking delivery | The booking form is a demo: nothing is sent. Where should requests go: email via a form service, texts, or WhatsApp? (718) 216-0910 may be a landline. Then wire `confirm()` in `BookingModal.svelte` and remove `COPY.booking.doneDemo`. Also confirm the slot rules in `BOOKING` (30-minute fittings). |
| Out-calls | Does she come to clients (GBP "Onsite services", one review)? Which area? |
| Services | Confirm the list drawn from reviews, and anything she doesn't do. |
| Photos | Ask for her own photos (the workroom, her hands at work, finished pieces on a form, before/after hems) for the hero and reviews wall; she can also add them to her GBP as owner photos. The 6 GBP photos are customers' own (Gloria E, Kimarie Yap, Sarah Su: themselves in their dresses, faces, a baby; Sarah blacked out her face in one), so they're used only with each customer's written OK. Street View (Google's imagery) can't be reused. At the user's request (2026-12-02) four of them are on the demo, credited on the reviews wall; see **Before launch**. |
| Logo | None exists. |
| Website | A 2023 review mentions "her website": ask if one still exists. |
| The space | Is 25-12 Union St a storefront or a home workroom? The GBP's Street View thumbnail shows a brick apartment building. Ask for the entrance / unit / buzzer note (`ADDRESS.unitNote`) and transit or parking tips (`ADDRESS.transit`); both are blank for now. |

## Review selection

Featured (in wall order), chosen to cover different reasons to book:
Gloria E. (a hem days before a wedding; attention to detail), Karen T.
(honest about what will work), Wendy L. (short notice; a new back piece),
Stefany T. (wedding dress, a week before), Betty M. (coat sleeves, good
advice), Alex (a dog's sweater, same day), Harry K. (in the neighbourhood for
years), Kimarie Y. (an even hem; her photos are on the wall too).

Trims: Gloria (the neckline sentence and her feelings about how she looked),
Wendy (how she found Margie), Stefany (the end), Harry (the middle).

Left out: Sarah Su (mentions her weight; her photo is on the wall), 林雪芳
(no Latin-script name to shorten), Sandra D. (swapped for Kimarie, who has
photos; her review mentions a home visit), Krystal D., Annette, Celeste A.,
Adrienne W., Sheryl M. (good, but covered by others), and two rating-only
reviews.

## Voice

The adjectives the business uses about itself, and where they came from.

- The GBP has no "From the business" description. Margie's own voice is in
  her replies to reviews: warm, personal, grateful, first person ("I'm here
  anytime for you", "you can call me anytime", "It was a pleasure working
  with you"), signed "Margie ❤️".
- What customers praise, most often: attention to detail, patience,
  precision, honesty about what will work, quick turnaround on short notice,
  creativity, reasonable prices, friendly and sweet.
- Customers also say she has sewn in the neighbourhood for a long time
  ("since I was a child", "many years of experience"). These are reviewers'
  claims, so they can be quoted in reviews but not stated as fact in copy.

## Before launch

- **Customer photos:** `detail-1.jpg` … `detail-4.jpg` are customers' own
  Google photos used without permission. Get each one's written OK through
  Margie, or replace them with Margie's own photos.
- Resolve everything under **Open**.
- Remove `<meta name="robots" content="noindex, nofollow">` from `src/app.html`.
