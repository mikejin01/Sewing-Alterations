---
name: start
description: Set up this site for a new business from the template's placeholder content. Collects the business's Google Business Profile and social accounts, pulls what it can, asks only for what's missing, fills in the facts and copy, restyles the page to the brand, checks it, and publishes it to GitHub Pages. Use when the user says "start" or asks to set up or build the site.
---

# Set up a new site from the template

The person you're talking to is building a demo site for a business, often
before the business is a client. They usually have little more than the
business's Google Business Profile (GBP) and social accounts. Your job is to
turn the placeholder template into that business's site and get it live.

Work through the steps in order. After each one, tick it in the **Setup
progress** checklist at the top of `docs/content-brief.md`, so a later
session can pick up where this one stopped. The file map is in
[README.md → Where things live](../../../README.md#where-things-live): use it
rather than guessing where things are.

## 1. Survey

Ask for everything in one message:

> To set up the site, send me what you have:
> - **Google Business Profile link** (needed)
> - **Social accounts**: Instagram, Facebook, TikTok, Linktree, website
> - Anything you already know that might not be online: email, the booking
>   number if it isn't the main phone, a logo file (path on this Mac)
>
> I'll pull the rest from their listings and only ask about gaps.

If they have no GBP link, ask for the business name and city, and find the
listing yourself.

## 2. Gather

Google Maps pages don't load through a plain web fetch. Read the GBP with the
Claude in Chrome tools (load them first), in a new tab:

- **Facts:** name, category, address, phone, website, hours (including
  special notes like "by appointment"), price range, attributes the business
  claims about itself (for example women-owned).
- **Coordinates:** from the URL (`@<lat>,<lng>` or `!3d<lat>!4d<lng>`), for
  `ADDRESS.geo`.
- **Rating:** the score and review count, with today's date.
- **Description:** the "From the business" text. Note its adjectives for the
  page's voice.
- **Services and prices:** from the Services or Menu tab, if there is one.
- **Reviews:** sort by "Most relevant", open "More" on long ones, and read
  about 30–50. Save candidates verbatim, with first name + last initial.
- **Photos:** the **"By owner"** tab only. Note the good ones: the space,
  the work, the people, close-ups.

Then read each social account: the bio, the services, how they take bookings
(the link in bio often goes to WhatsApp, a booking app, or a phone number),
handles, the profile picture (a logo fallback), and the owner's own photos.

Write each fact into the **Confirmed** table in `docs/content-brief.md` as
you go, with its source. Where sources disagree (for example an old address
in reviews), log it under **Open** rather than picking one silently.

## 3. Confirm and fill gaps

Show a short summary of what you found: name, address, phone, hours,
services, rating, how many usable reviews and owner photos, the logo source.
Then ask only about what's missing or unclear. Use AskUserQuestion for
choices, and plain chat for free text. Typical questions:

- **Booking:** which WhatsApp number receives bookings (usually the main
  phone)? Confirm only works with WhatsApp; if they use a booking app
  instead, note it under **Open**.
- **Out-calls:** do they also go to clients' homes or hotels? If yes, which
  area? This sets `BOOKING.outcalls`.
- **Prices:** if none are published, the menu shows "text for rates". Never
  guess prices.
- **Logo:** use the file they gave, the GBP logo, or the social profile
  picture?
- **Email**, and anything they want left off the site.

Before downloading any photos or logo files, list them (what each one is,
and where it's from) and get an OK.

## 4. Fill in the content

**`src/lib/business.js`:** replace every placeholder.
- `NAME` is the name as the business writes it; the wordmark uppercases it.
- `PHONE.e164` is `+1` plus 10 digits; `PHONE.display` is `(xxx) xxx-xxxx`.
- `SOCIAL`: remove accounts they don't have. `instagram` is linked from
  Reviews, Visit and the footer. If there's no Instagram, point those three
  `SOCIAL.instagram` links in `SitePage.svelte` at their main account, or
  remove them.
- `LINKS.google` is the GBP URL.
- `RATING`, `HOURS`, `HOURS_NOTE`, and `BOOKING`: set `timeZone` and
  `outcalls`, and check the slot rules fit how they work.
- `SERVICES`: put the core services in `group: 'primary'` (the large card)
  and add-ons and extras in `'secondary'`. Only add `prices` that were
  published or given to you.
- `REVIEWS`: 8 real ones, varied in length and in what they praise
  (results, care, the space, the people). Leave out reviews about someone's
  looks, anything suggestive, complaints, and ones that name competitors. If
  there are fewer than 8, remove the extra entries from `FEED`.
- `SCHEMA`: the closest `@type` and a one-sentence description.

**`src/lib/copy.js`:** rewrite every string in the business's own voice (the
adjectives from step 2). Keep the keys, because the page reads them.
- Hero `line1` and `line2` are a short phrase split in two, each under
  about 18 characters.
- SEO title under about 60 characters; description about 150.
- Card titles go in `services.primaryTitle` and `secondaryTitle`.
- `booking.timezone` and `tzShort` must match `BOOKING.timeZone`.
- `footer.disclaimer` is a note their field needs, or `''`.
- No claim that isn't in the sources. Record the voice in the brief.

**Photos** (`static/assets/images/`): use owner photos where they're good
enough, otherwise free-license stock that fits the business (Pexels,
Unsplash). Approximate sizes:

| Slot | Size (px) | Notes |
|---|---|---|
| `hero.jpg` | 1200 × 800, landscape | Centre of the hero collage |
| `about.jpg` | 933 × 1400, portrait | |
| `feature.jpg` | 1200 × 1600, portrait | Out-calls section |
| `detail-1.jpg` … `detail-4.jpg` | 2:3, 4:5, 1:1, 1:1 | Ratios match `FEED`; detail-1 and detail-3 also appear in the hero |

Keep each file under about 300 KB, and rewrite the table in
`static/assets/images/README.md` with every image's source and license.

**Logo:** save the original in `docs/brand/`. `static/assets/brand/logo-mark.svg`
must be a single filled shape, because the page uses it as a CSS mask and
colours it itself. For a raster logo, isolate the symbol (not the lettering;
the wordmark already spells the name), then trace it:
`sips -s format bmp in.png --out /tmp/mark.bmp && potrace -s /tmp/mark.bmp -o static/assets/brand/logo-mark.svg`.
Flatten a transparent PNG onto white first. If tracing gives a poor result,
draw a simple mark from the logo's main shape, or keep the sparkle, and log
"ask for a vector logo" under **Open**.

## 5. Restyle

Set each `:root` token in `src/app.css` by its role, taking colours from the
logo, and then from the storefront or photos. Keep the token names. The
roles:
- `--brand`: the logo's main colour
- `--band`: a deeper shade of it
- `--accent`: a second logo colour
- `--paper`: a warm light background
- `--ink`: near-black, tinted toward the brand

Check the contrast targets listed in the comment there:

```bash
node -e 'const L=h=>{const c=h.match(/\w\w/g).map(x=>{x=parseInt(x,16)/255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4});return .2126*c[0]+.7152*c[1]+.0722*c[2]};for(const p of process.argv.slice(1)){const[a,b]=p.split(":");const[x,y]=[L(a),L(b)].sort((m,n)=>n-m);console.log(`#${a} on #${b}: ${((x+.05)/(y+.05)).toFixed(1)}:1`)}' fcf4ee:42205f 5e2b88:faf5f1
```

Pairs are `text:background`, as hex without `#`. Run the `--on-band` /
`--band` pair and each of `--brand`, `--accent-deep` and `--ink-soft` on
`--paper`.

Then:
- **`theme-color`** in `src/app.html`: set it to `--band`.
- **`static/favicon.svg`:** swap in the new mark's path and the `--paper` /
  `--brand` / `--accent` colours.
- **Fonts:** keep Fraunces and Poppins unless the brand clearly calls for
  something else. Pick the `--wordmark` face to echo the logo's lettering.
  Update the Google Fonts request in `src/app.html` and the font tokens
  together.
- **Wordmark:** `textLength` stretches or squeezes the name to fit. For a
  very short or very long name, adjust `.il-wordmark text` in
  `SitePage.svelte` until it reads well.
- **Doodles** (sprig, sparkle, clover, squiggle) are coloured by tokens and
  normally need nothing. Change a doodle's shape only if it clashes with the
  business.

## 6. Check

1. `pnpm install` if needed, then `pnpm build` must pass.
2. Run `pnpm dev` on a free port and look at every section at 1440 px and at
   390 px wide. Fix wordmark fit, text overflow, image crops, and contrast.
3. **Test booking:** open the dialog, pick a service and a time, and fill in
   the details. Stub `window.open` so WhatsApp doesn't open:
   ```js
   window.open = (u) => (window.__wa = decodeURIComponent(u.split('text=')[1]));
   ```
   Press Confirm, then read `window.__wa`. The number and the request text
   must be right. Also check the studio-or-out-call choice matches
   `BOOKING.outcalls`.
4. **No placeholders left:**
   `grep -rnE "Your Business|Anytown|555-0123|5555550123|Sample [A-H]\.|yourbusiness|TEMPLATE" src static docs`
   must print nothing. Every placeholder in the template carries one of
   these markers. The phone field's `(555) 555-5555` example stays.
5. Show the user desktop and phone screenshots, and list what's still under
   **Open** in the brief. Make the changes they ask for.

## 7. Finish and publish

Once the user is happy with the site:

1. `README.md`: replace the title and the opening paragraphs with the
   business name, one line on what the site is, and a status line (demo, not
   indexed until launch). Delete the "Start a new site" section. Keep
   "Where things live".
2. `package.json`: set `name` to the repo name and write a one-line
   `description`.
3. `docs/content-brief.md`: delete the Setup progress section, and make sure
   **Open** lists everything left to ask the business.
4. Delete `.claude/skills/start/` and the "## Setup pending" section of
   `CLAUDE.md`. Git history keeps them.
5. Commit everything with a message like `<Name> site from the Illustrative
   template`.
6. Ask before publishing. Pushing makes the site public. Then follow
   **Deploy (GitHub Pages)** in `CLAUDE.md`:
   - Enable the deploy workflow. It arrives disabled from the template.
   - Turn on Pages.
   - Push to `main`.
   - Watch the run until it succeeds.
   - Give the user the live URL, `https://<owner>.github.io/<repo>/`.
