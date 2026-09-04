# ClearPath Cleaning — Website

> **This is a demonstration build.** ClearPath Cleaning is a fictional business.
> The address, testimonials, team members, credentials, insurance figures and
> the `4.9 / 212` review rating in this repository are all invented placeholder
> content used to build and evaluate the site. **None of it describes a real
> company, and none of it should be published as fact.**
>
> The telephone number in `src/config/site.ts` is a **real, dialable number**,
> not a placeholder — treat it as live contact detail.
> Every placeholder is centralised in `src/config/site.ts` and listed in the
> pre-launch checklist at the bottom of this file.

A production-ready marketing site for a premium commercial and residential cleaning company.

**Stack chosen:** Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion (scroll reveal only).
The static-HTML alternative was not used.

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run typecheck
```

> **Windows note.** This project sits in a directory containing an `&`
> (`ClearPathCommercial&residentialCleaningServices`), which breaks npm's
> generated `.cmd` shims. If `npm run build` fails with
> `'…\node_modules\.bin\' is not recognized`, call the binaries directly:
>
> ```bash
> node node_modules/next/dist/bin/next build
> node node_modules/next/dist/bin/next start -p 3000
> node node_modules/typescript/bin/tsc --noEmit
> ```
>
> Renaming the folder to drop the `&` makes the normal npm scripts work.

---

## Pages

| Route          | Purpose                                                             |
| -------------- | ------------------------------------------------------------------- |
| `/`            | Split-path hero, positioning, services, process teaser, proof, price |
| `/residential` | Tiers, what's included, before/after, homeowner proof                |
| `/commercial`  | Industries, compliance and insurance, staffing and vetting           |
| `/services`    | Six services in detail, each with its own anchor and `Service` schema |
| `/process`     | The five-step editorial walkthrough, plus the guarantee              |
| `/about`       | Founder story, values, team, service area                            |
| `/contact`     | The multi-step quote form — the conversion page                      |

`/api/quote` receives the form. `/sitemap.xml`, `/robots.txt`, and
`/opengraph-image` are generated at build time.

### The split-path decision

The two audiences never share a page. The hero offers **For Your Home** and
**For Your Business** above the fold (`src/components/SplitPath.tsx`), and each
leads to a fully distinct landing experience. They share the shell — header,
footer, design system, quote form — and nothing else. The quote form reads the
`?path=residential` / `?path=commercial` query parameter and preselects the
property type accordingly, so the audience split survives into the funnel.

---

## Where to change things

### 1. Business details — `src/config/site.ts`

Everything the brief left in `[BRACKETS]` lives in this one file: phone, email,
address, service area, credentials, hours, pricing, rating, social links. It
feeds the header, footer, every page's copy, the JSON-LD schema, and all
metadata. **Change it here and nowhere else.**

Values currently set to plausible placeholders — replace all of them before
launch (each is marked `PLACEHOLDER` in the file):

- `email` (the phone number is already set to a real one)
- `address` (including `latitude` / `longitude` for the map and schema)
- `metro`, `serviceAreas` — set to the Treasure Valley (Boise, ID), matching the
  `(208)` phone. Confirm the city if the business operates from another Idaho
  market — `208` covers the whole state, and changing `address` + `serviceAreas`
  here updates every page, the schema, and the metadata.
- `yearsInBusiness`, `founded`, `credentials`
- `pricing.residentialFrom`, `pricing.commercialFrom`
- `rating` — **must** reflect real reviews. Fabricated `aggregateRating`
  values are a Google manual-action risk.

Team names, testimonials, and the `$2M general liability` figure in the trust
bar are also placeholders. Search for them in:

- `src/components/blocks.tsx` — `trustItems`
- `src/app/about/page.tsx` — `team`
- `src/app/*/page.tsx` — `testimonials` arrays

### 2. Design tokens — `src/app/globals.css`

The whole visual system is one `@theme` block. Tailwind v4 generates utilities
straight from it, so `--color-brand` becomes `bg-brand`, `text-brand`, and so on.
Change a token and the entire site follows.

```
Ground        #F7F5F1   warm off-white, never pure white
Ink           #14181C   deep charcoal, never pure black      16.9:1 on ground
Brand         #1F3D38   deep muted green-teal, dark bands
Brass         #B08D57   hairlines and on-dark accents only
Brass deep    #8A6A38   brass for TEXT on light + focus rings 4.6:1 on ground
Brass light   #C9A66B   brass for TEXT on the dark brand      5.1:1 on brand
Warm grey     #6B635A   secondary text                        5.4:1 on ground
Warm rule     #DDD8CE   hairline dividers (non-text)
```

**Three brasses, on purpose.** `#B08D57` is 2.8:1 on the ground and 3.8:1 on the
brand — fine for a 1px rule or an icon, illegal for text on either. Text uses
`--color-brass-deep` on light and `--color-brass-light` on dark. See the
accessibility section below.

Type, the display/body scale, section rhythm (`--spacing-section`,
`--spacing-gutter`), and the single motion curve (`--ease-calm`) are in the same
block. Fonts are **Fraunces** (display) and **Inter** (body), self-hosted by
`next/font` with `font-display: swap` — no third-party request, no layout shift.
To swap a family, change the import in `src/app/layout.tsx` and the
`--font-display` / `--font-sans` tokens.

### 3. Photography — `public/photography/`

The site ships with **17 real photographs** wired into `<PhotoSlot>`. They are
sourced from [Unsplash](https://unsplash.com) under the
[Unsplash License](https://unsplash.com/license), which permits commercial use
without attribution. They are chosen to match the brief's art direction —
editorial interiors, natural light, calm, empty, no people — and are still
**placeholders for the client's own commissioned shoot**.

**One grade, one system.** Stock photography arrives with many different white
balances. `.photo-grade` and `.photo-wash` in `globals.css` apply a single warm
grade and a subtle brand/brass wash over every image, which is what makes them
read as one commissioned set rather than an assortment. Tune those two rules and
all photography follows. Delete them once a real, consistently-graded shoot
lands.

To swap an image, drop a replacement at the same path — the aspect ratios are
declared on each `<PhotoSlot>` and the layout will not shift:

```tsx
<PhotoSlot
  src="/photography/res-hero.jpg"
  ratio="16/9"
  priority                        // above-the-fold images only
  sizes="100vw"
  alt="…"                         // must describe the ACTUAL photo
  note="Art direction for the photographer. Never shown to visitors."
/>
```

Omit `src` and the slot falls back to a warm tonal placeholder.

#### What is deliberately still a placeholder

Three slots are left as tonal placeholders on purpose, and should stay that way
until real assets exist:

- **The founder portrait and three team portraits** (`/about`). Attaching
  invented names and job titles — "Nadia Okonjo, Founder" — to photographs of
  real, identifiable people would misrepresent them. These need actual portraits
  of actual staff.
- **The before/after pair** (`/residential`). The copy beside those two frames
  promises *"Same room, same light, same lens… never re-styled or re-staged."*
  No stock pair can honour that claim, and using one would make the page assert
  something untrue. These need a real client shoot.
- **The service-area map** (`/about`). Specified as a custom hairline
  illustration, not a photograph.

**Art direction for the real shoot:** editorial interiors — natural light, calm,
empty, beautifully composed rooms. One warm grade across the whole set. No people
in gloves, no spray bottles, no sparkles, no bubbles, no blue-and-yellow.

### 4. Wiring the quote form

`src/app/api/quote/route.ts` validates every submission against
`src/lib/quote.ts` (shared with the client, so the two can never disagree) and
then **stops at a `console.info`**. The integration point is marked with a boxed
comment; drop in Resend/Postmark/SendGrid or a CRM webhook there.

Copy `.env.example` to `.env.local` and fill in the secrets. Before going live,
add a rate limiter — the route has none.

The form already handles: per-field validation on the client and again on the
server, a honeypot field (accepted silently with a `200` so bots learn nothing),
malformed JSON (`400`), and `GET` (`405`).

---

## Measured results

Lighthouse, run against the production build on localhost with Lighthouse's
default simulated mobile throttling (slow 4G, 4x CPU slowdown):

| Page          | Perf  | A11y | Best practices | SEO |
| ------------- | ----- | ---- | -------------- | --- |
| `/`           | 92–93 | 100  | 100            | 100 |
| `/residential`| 91–94 | 100  | 100            | 100 |
| `/commercial` | 92–94 | 100  | 100            | 100 |
| `/services`   | 90–92 | 100  | 100            | 100 |
| `/process`    | 94–95 | 100  | 100            | 100 |
| `/about`      | 93–96 | 100  | 100            | 100 |
| `/contact`    | 94–98 | 100  | 100            | 100 |

Performance is given as a range because localhost runs vary by a point or two.
**Measure on a warm cache.** The first request to a page after a build triggers
on-demand image optimisation, which inflates LCP — a cold run scored the home
page 75 and a warm run 92 with no code change between them.

CLS is 0 on every page. The image-heavy pages sit 1–3 points lower than they did
before real photography was added, which is the expected trade. Remaining
headroom is LCP under simulated throttling; serving from a CDN with brotli and
HTTP/2 lifts this further.

Two performance decisions worth keeping:

- **Fraunces is loaded with the weight axis only.** Adding its `SOFT`, `WONK`,
  and `opsz` axes tripled the file to 118KB and cost ~6 Lighthouse points for
  variation settings this design never uses. Do not add axes back without
  re-measuring.
- **Framer Motion is loaded through `LazyMotion` + `m`** (`MotionProvider.tsx`),
  not the full `motion` runtime — 28KB less JS on every page. The provider uses
  `strict`, so importing `motion.*` throws rather than silently reintroducing
  the heavy path.

## Accessibility

WCAG 2.1 AA, verified against the running build (Lighthouse accessibility 100
on all seven pages):

- Exactly one `<h1>` per page; no skipped heading levels on any page.
- Real landmarks (`header`, `main`, `nav`, `footer`, `aside`) and a skip link.
- All text clears 4.5:1. The palette table above lists the measured ratios.
- Focus rings are visible everywhere, in `--color-brass-deep` at 2px with 3px
  offset.
- The multi-step form is fully keyboard-navigable: each step is a `<fieldset>`
  with the question as its `<legend>`, focus moves to the new question on every
  advance, step changes are announced through an `aria-live` region, and the
  progress bar exposes `role="progressbar"` with `aria-valuetext`.
- Every input has a real `<label>`. No placeholder-as-label anywhere.
- Errors use `role="alert"` and are linked by `aria-describedby`.
- `prefers-reduced-motion: reduce` disables every transform and keeps opacity
  only, per the brief — verified: zero live transforms across 199 elements.

**Two brasses, and why it matters.** `--color-brass` (#B08D57) is only 3.8:1 on
the dark brand ground, which fails AA for the 11px eyebrow labels. On-dark text
must use `--color-brass-light`; on-light text must use `--color-brass-deep`.
Plain `--color-brass` is for hairlines and icons only. This was a real audit
failure before it was caught, so keep the split if you retune the palette.

## Mobile

Designed mobile-first and verified at 375 / 768 / 1280 / 1600. No page scrolls
horizontally at any width.

- **Touch targets.** Every interactive element clears the 44px comfortable
  minimum on coarse pointers. This is done with real padding under
  `@media (pointer: coarse)` in `globals.css`, not an expanded pseudo-element —
  overlapping hit areas let one link steal taps from the link above it. The
  `.link-underline` rule sets `background-origin: content-box` so that padding
  does not drag the brass underline away from the text.
- **Radio and checkbox rows** are wrapped in their `<label>`, so the whole
  327×96px row is tappable rather than the 16px control.
- **Eyebrow labels** step from 11px to 12px below 768px. The brief specifies
  11–12px; uppercase at 0.14em tracking needs the top of that range on a phone.
- **The header is opaque.** A translucent sticky bar let dark-section content
  ghost through it while scrolling, which read as a rendering fault.
- **The bottom bar** gives click-to-call top billing on mobile and collapses to
  a single full-width call link on `/contact`, where a second "Request a Quote"
  button would send the visitor to the page they are already on.

## Motion

One curve — `cubic-bezier(0.16, 1, 0.3, 1)` — everywhere. Fade-up on scroll is
20px of travel over 700ms (`src/components/Motion.tsx`). Images scale to 1.03 on
hover, never more. Links get an animated brass underline. There are no
carousels, no parallax, no spinning counters, and no autoplay.

Content is server-rendered and visible without JavaScript: the reveal animations
add opacity, they do not gate the content.

## SEO

Per-page title and meta description, canonical URLs, OpenGraph and Twitter cards
(the card image is generated at build time by `src/app/opengraph-image.tsx`), a
`CleaningService` `LocalBusiness` node with address, geo, hours, service area and
rating, a `Service` node per service, and `BreadcrumbList` on every interior page.

Per-page metadata goes through `pageMeta()` in `src/lib/metadata.ts`. Use it
rather than hand-writing a `Metadata` object: Next does **not** deep-merge
`openGraph` from the root layout, so a page that declares its own silently drops
`og:image`, `og:type`, `og:site_name`, and `og:locale`. The helper exists to make
that mistake impossible.

---

## Before launch

- [ ] Replace every `PLACEHOLDER` in `src/config/site.ts`
- [ ] Replace testimonials with real, attributed quotes
- [ ] Confirm `rating` matches your actual review profile, or remove it
- [ ] Confirm the insurance figure in `trustItems` and the credentials list
- [ ] Replace the Unsplash placeholders with the client's commissioned shoot
- [ ] Shoot the four team portraits and the before/after pair (still placeholders)
- [ ] Commission the service-area map illustration
- [ ] Wire `/api/quote` to email or CRM, and add a rate limiter
- [ ] Point `site.url` at the production domain
- [ ] Confirm the published starting-at prices with the business
