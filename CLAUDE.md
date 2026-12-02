# CLAUDE.md

One-page static website for a local appointment business: SvelteKit
(Svelte 5), deployed to GitHub Pages. Built from the
`demo-template-illustrative` template.

## Setup pending

This repo still holds the template's placeholder content ("Your Business").
When the user says **start**, or asks to set up or build the site, run the
`start` skill (`.claude/skills/start/SKILL.md`). If the **Setup progress**
checklist in `docs/content-brief.md` already has ticked steps, an earlier
setup was interrupted: say which step it reached and offer to continue from
the first unticked one.

The final setup commit deletes this section and `.claude/skills/start/`.

## Where things live

[README.md → Where things live](README.md#where-things-live) is the one map
of the project. Read it before editing, and update it when you add or move
something.

## Rules

- Every fact (name, address, phone, hours, services, prices, rating, reviews,
  images, schema) lives once, in `src/lib/business.js`. Every sentence on the
  page lives in `src/lib/copy.js`. Never hard-code either in a component.
- Colours: change token values in `:root` in `src/app.css`, never their
  names, and keep the contrast targets in the comment there. When the
  palette changes, also update `theme-color` in `src/app.html` and the
  colours in `static/favicon.svg`.
- Record where each fact came from, and what's still unconfirmed, in
  `docs/content-brief.md`.
- Never invent facts: reviews, ratings, prices, awards, years in business,
  or claims like "women-owned" must come from the business or its own
  listings. Reviews are quoted verbatim ("…" marks a trim) with a first name
  and initial.
- Photos: the business's own photos, or free-license stock. Never photos that
  customers uploaded to Google. List every image's source and license in
  `static/assets/images/README.md`.
- Keep `<meta name="robots" content="noindex, nofollow">` in `src/app.html`
  until the business confirms its details and the user says to launch.
- Before calling a change done: `pnpm build` passes, and visual changes are
  checked in a browser at desktop width and at phone width (390 px).

## Deploy (GitHub Pages)

Every push to `main` builds and deploys the live site through
`.github/workflows/deploy.yml`. In a repo made from the template, two things
must be switched on before the first deploy:

1. **The workflow.** The template repo keeps "Deploy to GitHub Pages"
   disabled, so template pushes don't fail. Check it with
   `gh workflow list --all`. If it shows `disabled_manually`, run
   `gh workflow enable deploy.yml`.
2. **Pages.** Run `gh api -X POST repos/{owner}/{repo}/pages -f build_type=workflow`.
   An "already exists" error means it's already on.

Then push, or start a deploy with `gh workflow run deploy.yml`. Watch it
with `gh run watch`. The site is at `https://<owner>.github.io/<repo>/`.
