# findSALT — Implementation Plan

_Companion to `website-brief.md` · v1 · 2 Nov 2026_

Phases are listed in build order. Each phase ends with a check before the next one starts. Items blocked on client input are marked **[needs: …]**.

---

## Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript | Static/ISR pages, good SEO, i18n routing |
| Styling | Tailwind CSS + CSS variables for tokens | Fast and consistent; stripes built as CSS gradients |
| Motion | GSAP + ScrollTrigger (+ Lenis smooth scroll, optional) | Stripe wipes, pinned timeline, marquees |
| CMS | Sanity (embedded Studio at `/studio`) | Team edits menu, locations, jobs and timeline |
| Forms | Next.js server actions → Resend (email) + saved to Sanity (or CRM later) | Leads in the inbox and stored |
| Anti-spam | Cloudflare Turnstile + honeypot | No annoying CAPTCHA |
| Hosting | Vercel | Preview deployments per branch |
| Analytics | GA4 or Plausible + custom events | Track order clicks per app and per country |
| Images | Sanity image pipeline + `next/image` | Cut-out PNG/WebP with sizing |

---

## Phase 0 — Inputs & setup
- [x] Logo + truck icon references received (`assets/reference/`)
- [ ] Collect the rest: logo as vector SVG, menu, branches, delivery-app links **[needs: client]**
- [ ] Confirm the logo typeface with the designer. Otherwise use Bebas Neue (or Anton for hero) from Google Fonts via `next/font`.
- [x] Trace the five truck icons as custom SVGs (`assets/icons/`: burger, fries, drink, ice-cream, salt-shaker)
- [ ] Client reviews the icons (ask for the original truck artwork, if it exists, for a final cleanup)
- [ ] Wrap the five brand SVGs as React components (`size`, `strokeWidth` props). Use `@tabler/icons-react` for generic UI icons only.
- [ ] Set up the repo, Vercel project, Sanity project and domain

**Check:** the logo font is decided and the icon set is drafted.

## Phase 1 — Scaffolding
- [ ] `create-next-app` (TS, App Router, Tailwind, ESLint, Prettier)
- [ ] Folder structure: `app/[locale]/…`, `components/`, `sections/`, `lib/`, `sanity/`
- [ ] i18n routing with `en` only and the `ar` slot reserved (e.g. `next-intl`). Use logical CSS (`ms-`, `pe-`, `start`/`end`) everywhere.
- [ ] Sanity Studio embedded, environment variables, typed GROQ queries
- [ ] Base layout: `<html lang dir>`, fonts via `next/font`, metadata defaults
- [ ] CI: lint + typecheck + build on PR

**Check:** an empty site deploys to Vercel and Studio loads.

## Phase 2 — Design system
- [ ] Tokens: colors (`salt-black`, `salt-white`, `salt-paper`, greys), fluid type scale, spacing, radii, stripe width
- [ ] Utilities: `.stripes-v`, `.stripes-diag`, and an animated stripe mask
- [ ] Components: Button (3 variants), Sticker, Icon, Marquee, StripeField, CutoutDish, Polaroid, MenuItemRow, LocationCard, TimelineItem, Form fields, Modal
- [ ] Motion helpers: `useReveal`, stripe-wipe transition, sticker wobble, all respecting `prefers-reduced-motion`
- [ ] `/styleguide` page (dev only) showing every token and component

**Check:** the client signs off on the styleguide (fonts, stripes, stickers, buttons).

## Phase 3 — CMS schemas
- [ ] `siteSettings` (socials, WhatsApp number, emails, default SEO)
- [ ] `country` (UAE / KSA / Qatar, currency, delivery apps + links)
- [ ] `branch` (name, slug, country, address, geo, hours, photos, app links)
- [ ] `menuCategory`, `menuItem` (name, description, image, tags, price per country, availability per country, "limited drop" flag)
- [ ] `popUp` (title, place, dates, image), optional and can be empty
- [ ] `timelineEvent` (year, title, text, illustration)
- [ ] `job` (title, city, type, description)
- [ ] `lead` (type: catering / franchise / contact / career, payload, status) as read-only records in Studio
- [ ] Seed with placeholder content

**Check:** the client can edit a menu item and a branch in Studio.

## Phase 4 — Global shell
- [ ] Header: logo, nav, `ORDER NOW`; becomes sticky and compact on scroll
- [ ] Mobile menu: full-screen striped overlay with large nav links
- [ ] **Order-app picker:** country select (saved in a cookie or localStorage) → app buttons → outbound link with UTM tags + analytics event
- [ ] Footer: nav, countries, socials, legal
- [ ] 404 page (on-brand: `NO SALT HERE.`)

## Phase 5 — Home page (section by section)

_Built 2 Nov 2026 in `web/` (Next.js 15, Tailwind v4, GSAP). Content is in `web/src/content/home.ts` until the CMS is set up, and photo slots are placeholders. Add `?motion=off` to the URL to skip animations._
1. [x] Hero: stripe field, cut-out slider drop-in, headline, two CTAs, stickers
2. [x] Marquee divider
3. [x] Manifesto block → Our Story
4. [x] Signature sliders polaroid collage **[needs: signature dishes]**
5. [x] Journey teaser (mini-timeline)
6. [x] Find us: country tabs + branch cards
7. [x] Truck hire band (dark) + WhatsApp
8. [x] Franchise band with stats
9. [x] Social grid (static images first; Instagram API later if wanted)

**Check:** review the home page on mobile and desktop and do a Lighthouse pass.

## Phase 6 — Inner pages
- [ ] **Menu:** sticky category nav, item rows, country switch for prices, limited-drop banner, sticky mobile `ORDER NOW`
- [ ] **Locations:** country filter, branch cards, `/locations/[slug]` detail with map embed + app links, pop-ups section
- [ ] **Our Story:** manifesto, pinned horizontal timeline (desktop) / vertical (mobile), values, team
- [ ] **Catering & Truck Hire:** event types, 3-step how-it-works, gallery, enquiry form + WhatsApp, FAQ
- [ ] **Franchise:** pitch, benefits, profile, process, enquiry form
- [ ] **Careers:** jobs list + general application with CV upload (Sanity asset or storage bucket)
- [ ] **Contact:** form with a topic dropdown, direct contacts
- [ ] **Legal:** privacy, terms

## Phase 7 — Forms & integrations
- [ ] Server actions with validation (zod), Turnstile and a honeypot
- [ ] Email via Resend to the right inbox per form type **[needs: emails]**
- [ ] Write each lead to Sanity `lead`; plan a CRM hook (HubSpot or Zoho) as an optional later step
- [ ] WhatsApp deep links with pre-filled text per context
- [ ] Analytics events: `order_click {country, app}`, `whatsapp_click`, `form_submit {type}`

## Phase 8 — SEO, performance & accessibility
- [ ] Metadata + Open Graph images per page; `sitemap.xml`, `robots.txt`
- [ ] Structured data: `Restaurant` per branch (address, hours, geo), `Organization`, `Menu`
- [ ] Performance: image sizing, font subsetting, lazy GSAP; target LCP < 2.5s on 4G and CLS < 0.1
- [ ] Accessibility: keyboard navigation, focus states, alt text, marquees pausable, reduced motion, AA contrast
- [ ] Cross-browser and device QA (iOS Safari is a priority)

## Phase 9 — Launch
- [ ] Load real content and replace placeholder copy
- [ ] Final client review on the staging URL
- [ ] DNS cutover, redirects from any old URLs, Search Console + analytics verification
- [ ] Hand-over: a short Studio guide for the team (editing the menu, branches and jobs)

## Phase 10 — After launch (later)
- [ ] **Arabic (RTL):** translate content in Sanity (field-level i18n), Arabic fonts, mirrored layouts, `/ar` routes, hreflang
- [ ] Instagram feed integration
- [ ] CRM integration for leads
- [ ] Merch or products, if the business adds them

---

## Dependencies on the client
| Needed for | Item |
|---|---|
| Phase 0 | Logo as vector SVG + original font name; sign-off on draft icons |
| Phase 3 / 6 | Full menu + prices per country, branch list |
| Phase 4 | Delivery apps + links per country / branch |
| Phase 5 | Signature dishes, cut-out slider photography |
| Phase 6 | Journey milestones, event photos, franchise numbers |
| Phase 7 | Lead email addresses, WhatsApp number |
| Phase 9 | Domain access |
