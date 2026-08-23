# Build Prompt — ClearPath Cleaning Services Website

> Paste everything below the line into Claude Code (or your AI builder of choice).
> Fill in the `[BRACKETED]` values first — they're the only things the AI can't invent for you.

---

## ROLE

You are a senior product designer and front-end engineer who builds sites for luxury hospitality and high-end property brands. Build a complete, production-ready marketing website for a cleaning company. The bar is a boutique hotel's site, not a local contractor's site.

## THE BUSINESS

- **Name:** ClearPath Cleaning
- **Tagline direction:** something about clarity, order, and calm — not "sparkle," "shine," "magic," or anything with a bubble motif
- **Services:** commercial and residential cleaning
- **Service area:** [CITY / METRO AREA]
- **Domain:** [clearpathcleaners.com]
- **Phone / email:** [PHONE] / [EMAIL]
- **Credentials:** [licensed / bonded / insured — list what's true]
- **Years in business:** [N]

**Positioning:** ClearPath is the premium option. Clients are owners of well-appointed homes and managers of Class A offices, medical suites, and boutique retail. They are not price shopping. They are buying reliability, discretion, and the absence of hassle. Every word and pixel should signal *this is handled* — never *cheap, fast, or discounted*.

## CRITICAL ARCHITECTURE DECISION

Two audiences with almost nothing in common. A homeowner and a facilities manager need different proof, different language, and different calls to action. **Split them within the first screen.** The hero offers two clear paths — *For Your Home* and *For Your Business* — leading to two fully distinct landing experiences that share a shell but not content. Do not build one mushy page that tries to serve both; that is the single most common failure mode for this kind of site.

## DESIGN DIRECTION — "MODERN LUXURY"

Luxury here means **restraint and confidence**, not ornament. Read these as hard rules.

**Palette**

- Ground: warm off-white `#F7F5F1` — never pure white
- Ink: deep charcoal `#14181C` — never pure black
- Brand: a deep, muted green-teal `#1F3D38` for surfaces and emphasis
- Accent: brushed brass `#B08D57`, used *sparingly* — hairline rules, a small icon, an underline on hover. Never a full brass button, never a gradient.
- Support: two warm greys for secondary text and dividers
- Dark sections are welcome as full-bleed bands for contrast; the site is predominantly light.

**Typography**

- Display: a high-contrast serif with real elegance (Canela, Ogg, or from Google Fonts: **Fraunces** or **Instrument Serif**). Large sizes, tight letter-spacing (-0.02em), generous line-height (1.1).
- Body: a clean neutral grotesque (**Inter**, **Söhne**, or **Geist**), 17–18px base, line-height 1.65, max 68ch measure.
- Eyebrow labels: uppercase, 11–12px, letter-spacing 0.14em, in warm grey.
- Never more than two families. Never a script font.

**Layout and space**

- 12-column grid, generous outer margins (min 6vw desktop). Whitespace is the primary luxury signal — when in doubt, add more.
- Section padding 120–160px desktop, 72–88px mobile.
- Asymmetry over centered symmetry: offset hero, editorial two-column blocks with unequal weight, images that break the grid.
- Hairline 1px rules in a warm grey to divide sections. Numbered section labels (01 / 02 / 03).

**Imagery**

- Editorial interior photography: natural light, calm, empty, beautifully composed rooms. Architectural Digest, not a cleaning catalog.
- **Ban:** stock photos of smiling people in gloves with spray bottles, thumbs-up, sparkle or star graphics, blue-and-yellow "clean" clichés, bubbles.
- Subtle duotone or a warm color grade so all photography reads as one system.
- Use `[PLACEHOLDER]` image slots with descriptive alt text and correct aspect ratios if real photos aren't available yet.

**Motion**

- Slow and understated. Fade-up on scroll (16–24px travel, 600–800ms, `cubic-bezier(0.16, 1, 0.3, 1)`).
- Images scale gently on hover (1.03 max). Links get an animated underline in brass.
- No bouncing, no parallax carousels, no counters spinning up, no autoplay sliders.
- Respect `prefers-reduced-motion` — disable all transforms, keep opacity only.

## SITE STRUCTURE

1. **Home** — split-path hero, positioning statement, service overview, proof (credentials + reviews), a single strong CTA
2. **Residential** — service tiers, what's included, before/after, homeowner testimonials, booking CTA
3. **Commercial** — industries served (office, medical, retail, property management), compliance and insurance, staffing and vetting, "request a walkthrough" CTA
4. **Services** — detailed breakdown: recurring, deep clean, move-in/move-out, post-construction, janitorial, floor care
5. **Our Process** — a numbered, editorial 4–5 step walkthrough. This is where trust is won: vetting, walkthrough, custom scope, consistent crew, quality check.
6. **About** — founder story, values, team, service area map
7. **Contact / Get a Quote** — the conversion page

## CONVERSION REQUIREMENTS

- **Primary CTA:** "Request a Quote" — persistent in the header, repeated at each section's natural end.
- **Quote form:** multi-step, one question per screen, with a progress indicator. Fields: property type → square footage → frequency → services needed → name, email, phone, address. Multi-step converts far better than one long form, and it feels considered rather than transactional.
- **Secondary CTA:** click-to-call, prominent on mobile.
- Trust bar near the fold: licensed / bonded / insured / background-checked staff / satisfaction guarantee — as clean icon-and-text pairs, not badge clip-art.
- Real testimonial slots with name, role, and neighborhood or company type.
- Show a **starting-at price or price range** if the business is willing. Luxury buyers read hidden pricing as a haggling setup.

## TECHNICAL SPEC

- **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS. Framer Motion for scroll animation only.
- **If a static site is preferred instead:** one HTML file per page plus vanilla CSS with custom properties, no build step. State which you chose.
- Fully responsive: 375 / 768 / 1280 / 1600 breakpoints. Design mobile-first for the quote form specifically.
- **Accessibility:** WCAG 2.1 AA. Real semantic landmarks, visible focus rings in brass, 4.5:1 minimum contrast on all text, keyboard-navigable multi-step form, labeled inputs (no placeholder-as-label).
- **Performance:** Lighthouse 95+. `next/image` with proper sizing, fonts self-hosted with `font-display: swap`, no layout shift, no render-blocking third-party scripts.
- **SEO and local:** per-page title and meta description, OpenGraph tags, `LocalBusiness` and `Service` JSON-LD schema with address, hours, service area, and aggregate rating. Semantic heading hierarchy — exactly one `h1` per page.
- Forms post to a stubbed `/api/quote` route with validation; leave a clear comment where the real email or CRM integration goes.

## DELIVERABLES

1. All pages built and internally linked
2. A `README.md` covering setup, where to swap images, where to change brand tokens, and how to wire the form
3. Design tokens centralized (Tailwind config or CSS custom properties) so colors and type can be changed in one place
4. Realistic placeholder copy in the brand voice — never `lorem ipsum`

## BRAND VOICE

Confident, spare, warm. Short declarative sentences. Speak to outcome and relief, not to effort or chemicals.

- Yes: *"Come home to order."* / *"A team you'll recognize, every visit."* / *"We handle the details you shouldn't have to think about."*
- No: *"We're passionate about cleaning!"* / *"Sparkling results guaranteed!!"* / *"Best prices in town."*

No exclamation points. No emoji. No stacked superlatives.

## BUILD ORDER

Start with the design system — tokens, typography scale, and three or four core components (button, section wrapper, eyebrow label, card). Show me the homepage first and wait for feedback before building the remaining pages.
