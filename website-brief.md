# findSALT — Website Brief

_Status: ideation, v1 · 2 Nov 2026_
_Open items are marked **[TBD]**._

---

## 1. Business context

**SALT** is the flagship brand of the independent movement. It began in 2014 as an Airstream trailer on Kite Beach, Dubai. It now runs trucks and fixed branches across the **UAE, KSA and Qatar**, and its core product is **burger sliders**.

> SALT is never just about a food truck. It's about doing simple things in the greatest way. It is built on the energy to constantly upstage ourselves, which creates an unpredictability that keeps people coming back. It celebrates the comfortable, the familiar and the classic in food, reimagined through creative experiences that stick with you. SALT has the freedom to travel and pop up in unexpected places.

The website has to show **both** sides: the truck's spontaneity and street culture, and a credible food company that can operate across three countries.

## 2. Purpose of the website

| Goal | What success looks like | Primary CTA |
|---|---|---|
| **Drive orders** | Visitors leave for a delivery app in their own country | `ORDER NOW` → app picker (country-aware) |
| **Catering & truck hire** | Qualified event leads (date, guests, city, budget) | `BOOK THE TRUCK` → form + WhatsApp |
| **Find us** | Visitors find the nearest branch, its hours and directions | `FIND SALT` → Locations |
| **Brand & franchise** | Story builds affinity, and partners submit franchise leads | `PARTNER WITH US` → Franchise form |

Secondary goals: hiring (Careers), press/contact, and growing Instagram/TikTok followers.

**Audiences:** hungry locals (mobile, ready to order now), event planners and HR teams (catering), mall and real-estate partners and investors (franchise), and job seekers.

## 3. Brand & design system

### 3.1 Principles
1. **Stripes are the signature.** The black and white stripes from the truck are the site's main graphic device. They frame sections and sit behind cut-out food photos.
2. **Monochrome UI, food in full color.** The interface has no color of its own, so the food photography carries all of it.
3. **Simple things, done greatly.** Use few components and execute them well, without decorative clutter.
4. **Unpredictable.** Small surprises reward exploring: sticker icons that wobble, rotating headline subheads and an occasional "pop-up" moment. This is the site's version of the truck turning up somewhere unexpected.

### 3.2 Color (strict monochrome)
| Token | Value | Use |
|---|---|---|
| `--salt-black` | `#0A0A0A` | Primary text, dark sections, stripes |
| `--salt-white` | `#FFFFFF` | Stripes, text on dark |
| `--salt-paper` | `#F4F1EA` | Default light background (warm off-white, like salt) |
| `--salt-grey-600` | `#5C5C5C` | Secondary text |
| `--salt-grey-200` | `#D9D6CF` | Borders, dividers |

Accessibility: every text/background pair must meet WCAG AA contrast. Focus rings are a 2px solid black/white outline, with no colored rings.

**Stripe pattern tokens:** `--stripe-width` (default 24px desktop / 16px mobile). Directions available: vertical (awning) and diagonal (45°, used for transitions). Build stripes in CSS (`repeating-linear-gradient`) rather than images, so they stay sharp and can be animated.

### 3.3 Typography
**Logo analysis** (`assets/reference/salt-logo.png`): the wordmark is a heavy, condensed, all-caps grotesque in white on black. It has flat terminals and a slightly rough, stamped or letterpress edge, which reads as printed truck signage rather than a clean digital font.

- **Display:** the logo's style, i.e. a heavy condensed grotesque.
  - **Closest free match:** **Bebas Neue** (Google Fonts). It has the same proportions and flat terminals, but is a little lighter than the logo.
  - **Heavier alternative:** **Anton** (Google Fonts), for very large hero headlines.
  - **Commercial options if budget allows:** Trade Gothic Bold Condensed No. 20, or Knockout.
  - **Action:** ask the logo's designer for the original font name. If it's a licensable font, use it.
  - **Rules:** headlines are always ALL CAPS, with tight leading (0.9–0.95) and slightly tight tracking.
  - **Texture:** the rough edge stays in the **logo SVG only**. Web type stays clean so it's readable. An optional subtle grain overlay can go on Display XL hero text only.
- **Body:** a clean neutral sans (e.g. Inter or Neue Haas Unica, final choice once the display face is known). Sentence case, 16–18px base.
- **Arabic-ready:** choose families that have an Arabic companion, or pair one later (e.g. IBM Plex Sans Arabic for body). Use logical CSS properties from day one.

Type scale (fluid with `clamp()`): Display XL 72–160px · H1 48–96 · H2 36–64 · H3 24–32 · Body L 20 · Body 16–18 · Caption 13 · Label 12 (caps, +8% tracking).

### 3.4 Icons & stickers
> **Final icon set (16 Dec 2026):** traced from the client's final artwork in `assets/reference/icons-final/`: the salt shaker, the burger, the fries (white carton), and the ice cream and drink stickers (with the SALT label). The shaker, ice cream and drink are set upright. The files are `assets/icons/*.svg`, filled shapes in `currentColor`. This replaces the drafts described below.

- The truck's outline icons (`assets/reference/truck-icons.png`) become the site's icon set. There are five: **burger, fries, drink, ice-cream cone, salt shaker**. Their style is a thick monoline with round caps and simple, chunky shapes.
- **Brand icons are traced from the truck.** The five icons were taken from the truck photo: its ink lines were picked out by computer and drawn on a 48-unit grid, and every line was then redrawn as a clean stroke laid exactly over that trace. Specs: 48px grid, 2px stroke, round caps and joins, `currentColor`. They live in `assets/icons/`, and `assets/icons-preview.html` shows them under the photo, on light, on dark and as stickers.

  | Truck icon | File | Traced details |
  |---|---|---|
  | Burger | `burger.svg` | Redrawn after the round SALT badge: solid dome bun, zigzag, solid patty and bottom bun |
  | Fries | `fries.svg` | Three U-shaped outlined fries, box with a straight left side, a slanted right side and a curved bottom |
  | Drink | `drink.svg` | Outlined bent straw, rounded lid band, cup with a straight left side and a slanted right side, drink wave |
  | Ice-cream cone | `ice-cream.svg` | Redrawn front-facing and symmetrical (by client request): three-bump scoop overhanging a straight cone, with a waffle lattice |
  | Salt shaker | `salt-shaker.svg` | Tall rounded cap with two holes, a collar band, a slightly flared body, an S with ball ends |

- The photo is low resolution (each icon is about 60×90 px), so the traces carry the truck's slightly hand-drawn asymmetry. If the original vector artwork exists, swap it in.

- **UI icons** (arrows, map pin, phone, menu, close) come from [Tabler Icons](https://tabler.io/icons) (MIT license). They have the same round-cap line style, so they sit well next to the brand set.
- **Final step:** a designer cleans up the drafts (or redraws them from the original truck artwork, if the client has it) before launch.

- **Colors:** use `currentColor`, so icons are white on dark and black on light, as on the truck.
- **Two forms:** (a) plain line icons in UI and lists; (b) **round stickers**, where an icon sits inside a black circle with a white outline and a slight random tilt (Gourou-style). Stickers are scattered across sections and wobble on hover.
- **Marquees:** looping strips of icons and short phrases (e.g. `SLIDERS ✦ SINCE 2014 ✦ KITE BEACH ✦ POP UP ✦`). Use them as dividers between major sections and pause them on hover and for `prefers-reduced-motion`.

### 3.4b Official brand artwork
Traced from the client's files (`assets/reference/`) into vectors (`assets/brand/`). On the site they're the `BrandArt` component and use `currentColor`, so they work in black or white.

| Asset | File | Where it's used |
|---|---|---|
| **Truck lockup** (SALT wordmark sitting on the Airstream) | `salt-truck-lockup.svg` | Footer logo, journey section header |
| **Truck** (the Airstream on its own) | `salt-truck.svg` | KSA stop on the journey map; future icon use |
| **Burger icon** (official) | `burger-official.svg` | Replaces the traced burger in the brand icon set |
| **Slogan: "Happy Salting"** (wavy type) | `happy-salting.svg` | Kept as artwork. On the site the slogan rides a wave like the artwork, with ScrollVelocity-style motion (drifts, speeds up with scroll, draggable; the wave swells with speed) in Montserrat ExtraBold: after the manifesto, after locations, and atop the footer. Also the first marquee word. |

The community is called **Salters** (from the bag: "Where next, Salters?"). Use it in copy.

### 3.5 Photography
- **Cut-out sliders:** hero dishes shot on transparent backgrounds and placed over stripe fields. They need a consistent angle (3/4 view), lighting and shadow. Commission one shoot for this.
- **Polaroids:** documentary photos of the truck, the crowds, Kite Beach and pop-ups, shown as tilted polaroid cards with handwritten-style captions (Pepperoni-style).
- **Branches:** clean interior and exterior shots for the Locations pages.

### 3.6 Voice & copy
Punny and playful, but never at the expense of clarity. Use the Pepperoni formula: an **ALL-CAPS headline** with a short **sentence-case subhead** underneath. Jokes go in headlines, and facts (hours, prices, policies) stay plain.

Brand sign-off: **Happy Salting**. Fans are **Salters**.

Examples (placeholder copy):
- `SMALL BUNS. BIG DEAL.` / Sliders since 2014.
- `PASS THE SALT.` / Catering that turns up anywhere.
- `WORTH ITS SALT.` / Partner with a GCC original.
- `WE MOVED. AGAIN.` / Find your nearest SALT.

### 3.7 Motion
Use GSAP + ScrollTrigger, kept short and snappy (150–400ms, ease-out).
- Stripe wipes as section transitions (diagonal stripes sweep across).
- Cut-out sliders drop and bounce slightly into place on enter.
- Stickers pop in with a small random rotation and wobble on hover.
- Marquees loop continuously.
- The journey timeline is pinned and scrubbed horizontally on desktop, and stacks vertically on mobile.
- Everything respects `prefers-reduced-motion` (falls back to fades or none).

### 3.8 Core components
Header (logo, nav, `ORDER NOW` button, country switch) · Mobile menu (full-screen, striped) · Button (primary solid / secondary outline / sticker-style round) · Marquee · Sticker · Stripe field · Cut-out dish card · Polaroid card · Menu item row (name, description, price, tags) · Location card (city, address, hours, map link, apps) · Timeline item · Form fields · Order-app picker modal · Footer.

## 4. Sitemap

```
/                     Home
/menu                 Menu
/locations            Locations (filter: UAE / KSA / Qatar)
/locations/[slug]     Branch detail
/our-story            Our Story (truck → company journey)
/catering             Catering & Truck Hire
/franchise            Franchise / Partners
/careers              Careers
/contact              Contact (+ press)
/legal/privacy, /legal/terms
```

Global: the header `ORDER NOW` button opens the **app picker**. It asks for the country (remembered after the first visit) and shows that country's delivery apps. **[TBD — the list of apps per country.]**

## 5. Page sections

### Home
1. **Hero:** a full stripe field with a large cut-out slider and the headline (e.g. `SMALL BUNS. BIG DEAL.`). CTAs: `ORDER NOW` and `FIND SALT`. Stickers are scattered around.
2. **Marquee divider:** icons + phrases.
3. **Manifesto:** a short version of the story ("Doing simple things in the greatest way") with a link to Our Story.
4. **Signature sliders:** the polaroid collage of 4–6 dishes. **[TBD — signature dishes.]** CTA: `SEE THE MENU`.
5. **The salt trail:** a dotted route map after the takeaway bag. Stops: Kite Beach 2014 (kitesurfer) → Abu Dhabi 2015 (trees) → Ajman 2016 (fort) → Dubai Mall 2016 (Burj Khalifa) → Al Khobar, KSA 2017 (truck) → Qatar (year TBD) → "Where next, Salters?". Snakes over two rows on desktop and runs as a vertical list on mobile. CTA: `THE FULL STORY`.
6. **Find us:** a country tab switch (UAE / KSA / Qatar) with branch cards. CTA: `ALL LOCATIONS`.
7. **Truck hire band:** a dark section, `PASS THE SALT.` CTAs: `BOOK THE TRUCK` and WhatsApp.
8. **Franchise band:** a short credibility pitch (years, branches, countries). CTA: `PARTNER WITH US`.
9. **Social grid:** Instagram/TikTok tiles with a follow marquee.
10. **Footer:** Happy Salting wave, truck lockup, nav, countries, socials. It ends with the **SALT sign** sitting on night beach sand, after the real light-box sign (`assets/reference/sign-lit-night.png`): front-facing, fully lit letter faces on a black base, with warm light spilling onto the sand. It flickers on when it scrolls into view, the L catches late, and the T blips now and then. Then the legal row.

### Menu
A sticky category nav (Sliders, Sides, Sauces, Drinks, Desserts **[TBD]**). Each item row shows the name, a description, the price (may vary by country), and tags (spicy, veg, new, limited). A rotating "limited drop" banner matches the brand's unpredictability. A country switch changes prices and availability. An `ORDER NOW` button is sticky on mobile.

### Locations
Country filter → branch cards → a branch detail page with address, hours, a map embed, photos and that branch's delivery-app links. Optional: a "Pop-ups" section for current one-off appearances (CMS-driven, can be empty).

### Our Story
The illustrated **truck → company journey** as a scroll-driven timeline: the same stops as the home page trail (Kite Beach 2014 → Abu Dhabi 2015 → Ajman 2016 → Dubai Mall 2016 → Al Khobar, KSA 2017 → Qatar), each with a photo and a short story **[TBD — Qatar year, stories and photos per stop]**. It opens with the full manifesto and closes with values ("Simple things, greatest way", "Upstage ourselves", "Pop up anywhere") and team/founder photos (optional).

### Catering & Truck Hire
Hero (the truck at an event) → event types (weddings, corporate, festivals, private parties) → how it works (3 steps) → optional packages → a polaroid gallery of past events → an enquiry form (name, company, email, phone, country/city, date, guest count, event type, budget range, message) next to a **WhatsApp** button with a pre-filled message → FAQ.

### Franchise / Partners
The pitch (story, footprint, numbers) → what partners get → the ideal partner profile → the process → an enquiry form (name, company, country, city, investment range, experience, message).

### Careers & Contact
Careers: culture blurb, open roles (CMS, can be empty) and a general application with a CV upload. Contact: general form with a topic dropdown (General / Press / Feedback), plus email, WhatsApp and socials.

## 6. Reference mapping

| Reference | Element | How SALT uses it |
|---|---|---|
| Gourou | Round sticker icons + marquees | Truck outline icons as black/white stickers, icon marquees as dividers |
| Gourou | Cut-out dish photos on graphic backgrounds | Cut-out sliders over stripe fields |
| Gourou | Tuk-tuk "from India to Paris" motif | The salt trail: dotted route map with landmark icons, based on SALT's own takeaway bag |
| Pepperoni | ALL-CAPS headline + witty subhead | Copy formula across every section |
| Pepperoni | Polaroid "Greatest hits" collage | Signature sliders and event photos |

Not borrowed: Gourou's bilingual twin headings (Arabic is planned as a separate RTL version), Pepperoni's promo blocks, the PDF menus and image-only buttons.

## 7. Technical direction (summary)
Next.js (App Router) + TypeScript + Tailwind + GSAP, with **Sanity** as the CMS for menu, locations, pop-ups, jobs, timeline and settings. The site is hosted on Vercel. Form leads go to email and a store (Sanity or a CRM). Analytics track order-click events per app and per country. Build English first, with i18n routing and logical CSS ready for Arabic. Details are in `implementation-plan.md`.

## 8. Open items
- [x] Logo reference received (PNG) → display style identified (heavy condensed grotesque)
- [ ] Logo as **vector SVG** + original font name from the logo designer
- [x] Truck icons received → traced set in `assets/icons/`
- [x] Official truck lockup, burger icon, "Happy Salting" slogan → traced to `assets/brand/`
- [x] Journey milestones (from the takeaway bag)
- [x] Kite Beach year confirmed: **2014** (the story is right; the bag's 2015 is not used)
- [ ] Year SALT opened in Qatar
- [ ] Signature dishes (4–6) + full menu, with prices per country
- [ ] Delivery apps per country (and links per branch)
- [ ] Branch list (address, hours, coordinates) per country
- [ ] Photography: cut-out slider shoot, archive truck/event photos
- [ ] Lead destination (which email addresses, which CRM if any), WhatsApp number
- [ ] Domain (findsalt.com?) and social handles
