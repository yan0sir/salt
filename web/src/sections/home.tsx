import Link from "next/link";
import {
  franchise,
  hero,
  journey,
  manifesto,
  marqueeWords,
  signatures,
  social,
  truckHire,
} from "@/content/home";
import { Button, buttonClass, Heading, Marquee, PhotoSlot, Sticker } from "@/components/ui";
import { BrandIcon, brandIconNames } from "@/components/icons/BrandIcon";
import { BrandArt } from "@/components/icons/BrandArt";
import { JourneyIcon } from "@/components/icons/JourneyIcon";
import { OrderButton } from "@/components/OrderPicker";

const wrap = "mx-auto max-w-7xl px-4 sm:px-8";

/* 1. Hero ------------------------------------------------------------ */
export function Hero() {
  return (
    // One screen tall on desktop; the awning hangs right under the header.
    <section data-hero className="relative overflow-hidden flex flex-col pt-[72px] sm:pt-[80px] min-h-[100svh] lg:h-[100svh] lg:min-h-[620px]">
      <div className="awning-wrap shrink-0">
        <div className="awning" />
      </div>
      <div className={`${wrap} w-full flex-1 min-h-0 grid items-center gap-6 py-6 lg:gap-8 lg:grid-cols-[1.3fr_1fr] lg:py-6`}>
        <div className="relative z-10">
          <p className="label mb-4" data-hero-copy>
            Kite Beach, Dubai · Est. 2014
          </p>
          <h1 className="display whitespace-nowrap text-[clamp(3.75rem,min(11vw,15vh),9.5rem)]">
            {hero.headline.map((line) => (
              <span key={line} className="block overflow-hidden pt-[0.08em] pb-[0.02em]">
                <span className="block" data-hero-line>
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-md text-lg sm:text-xl font-medium" data-hero-copy>
            {hero.subhead}
          </p>
          <div className="mt-7 flex flex-wrap gap-3" data-hero-copy>
            <OrderButton className={`${buttonClass("solid")} !text-2xl !px-7 !pt-4 !pb-3`} />
            <Button href="/locations" variant="outline" className="!text-2xl !px-7 !pt-4 !pb-3">
              Find SALT
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[min(250px,64vw)] sm:max-w-[400px] lg:max-w-[min(480px,54vh)]">
          <div className="relative aspect-square rounded-full stripes-v shadow-[0_0_0_4px_var(--salt-black)]" data-hero-dish>
            <div className="absolute inset-[14%] rounded-full bg-paper shadow-[0_0_0_4px_var(--salt-black)] grid place-items-center">
              <BrandIcon name="burger" className="w-[62%] h-auto" strokeWidth={1.6} />
              <span className="label absolute bottom-[12%] bg-ink text-salt px-2 py-1 text-[10px]">Cut-out slider photo</span>
            </div>
          </div>
          <Sticker icon="fries" size={92} tilt={-12} className="absolute -left-2 top-[8%]" />
          <Sticker icon="drink" size={84} tilt={10} className="absolute -right-1 top-[2%]" />
          <Sticker icon="salt-shaker" size={100} tilt={8} className="absolute -left-4 bottom-[6%]" />
          <Sticker icon="ice-cream" size={80} tilt={-8} className="absolute right-0 bottom-[12%]" />
        </div>
      </div>
    </section>
  );
}

/* 2. Marquee divider ----------------------------------------------- */
export function WordMarquee({ reverse = false }: { reverse?: boolean }) {
  const items = marqueeWords.flatMap((w, i) => [
    <span key={`w${i}`} className="display text-5xl sm:text-6xl px-6 pt-2">
      {w}
    </span>,
    <BrandIcon key={`i${i}`} name={brandIconNames[i % brandIconNames.length]} size={44} />,
  ]);
  return (
    <div className="bg-ink text-salt py-4 border-y-4 border-ink">
      <Marquee items={items} reverse={reverse} speed={40} />
    </div>
  );
}

/* 3. Manifesto ------------------------------------------------------ */
export function Manifesto() {
  return (
    <section className={`${wrap} py-24 sm:py-32`}>
      <div className="grid gap-10 lg:grid-cols-[auto_1fr] lg:gap-20 items-start">
        <Sticker icon="salt-shaker" size={140} tilt={-6} className="hidden lg:inline-grid" />
        <div>
          <p className="label" data-reveal>
            {manifesto.kicker}
          </p>
          <h2 className="display mt-4 text-[clamp(3.5rem,8vw,7.5rem)] max-w-5xl" data-reveal>
            {manifesto.headline}
          </h2>
          <p className="mt-8 max-w-2xl text-lg sm:text-xl leading-relaxed" data-reveal>
            {manifesto.body}
          </p>
          <div className="mt-10" data-reveal>
            <Button href="/our-story" variant="outline">
              Our story →
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 4. Signature sliders: polaroid collage --------------------------- */
const tilts = [-5, 3, -2, 4, -3];

export function Signatures() {
  return (
    <section className="py-24 sm:py-32 bg-salt border-y-4 border-ink overflow-hidden">
      <div className={`${wrap} flex flex-col sm:flex-row sm:items-end justify-between gap-6`}>
        <Heading title="Greatest hits" subhead="Small buns, big personalities." />
        <div data-reveal>
          <Button href="/menu">See the menu →</Button>
        </div>
      </div>

      <ul className="mt-14 flex gap-6 overflow-x-auto snap-x snap-mandatory px-4 sm:px-8 pb-8 lg:justify-center lg:overflow-visible lg:gap-0">
        {signatures.map((s, i) => (
          <li
            key={i}
            data-polaroid
            className="snap-center shrink-0 w-64 lg:w-60 xl:w-64 lg:-mx-2 bg-salt p-3 pb-5 shadow-[0_0_0_2px_var(--salt-black),8px_8px_0_var(--salt-black)] transition-transform duration-300 hover:-translate-y-2 hover:rotate-0 hover:z-10 relative"
            style={{ transform: `rotate(${tilts[i % tilts.length]}deg)` }}
          >
            <PhotoSlot icon={s.icon} label="Photo" className="aspect-square" />
            <p className="display mt-4 text-3xl">{s.name}</p>
            <p className="mt-1 text-grey-600 italic">{s.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* 5. Journey teaser ------------------------------------------------- */
// Dotted route like the takeaway bag: row 1 left→right, loop back, row 2 left→right.
// Drawn in a 1000×600 box; stop icons sit at x = 125/375/625/875, y = 90 (row 1) and 390 (row 2).
// Sized for 7 cells: 6 stops + "Where next" (row 2 ends at the third column).
const trailPath =
  "M125 90C250 30 250 150 375 90S500 30 625 90S750 150 875 90C990 120 985 235 800 240L200 240C30 245 30 330 125 390C250 330 250 450 375 390S500 330 625 390";

// Stop i sits at x = 125 + 250·(i % 4), y = 90 (row 1) or 390 (row 2) in the 1000×600 box.
const stopPoint = (i: number) => ({ x: 125 + 250 * (i % 4), y: i < 4 ? 90 : 390 });

function StopCell({ i, children, label, sub }: { i: number; children: React.ReactNode; label: string; sub: string }) {
  const p = stopPoint(i);
  return (
    <li className="flex flex-col items-center" data-trail-stop data-x={p.x} data-y={p.y}>
      {/* spacer puts the icon centre at 30% of the row (y = 90 of 300) */}
      <span aria-hidden="true" className="shrink-0" style={{ height: "calc(30% - 50px)" }} />
      <span className="relative z-10 grid place-items-center bg-ink px-3 h-[100px] shrink-0">{children}</span>
      <span className="display mt-2 text-3xl xl:text-4xl text-center">{label}</span>
      <span className="display text-2xl text-salt/60">{sub}</span>
    </li>
  );
}

export function Journey() {
  return (
    // Desktop: one screen tall and pinned while the trail lights up (see Motion.tsx, [data-trail]).
    <section
      data-trail
      className="bg-ink text-salt py-24 sm:py-32 overflow-hidden lg:py-0 lg:pt-[92px] lg:pb-8 lg:h-[100svh] lg:min-h-[680px] lg:flex lg:flex-col"
    >
      <div className={`${wrap} w-full lg:flex lg:flex-col lg:flex-1 lg:min-h-0`}>
        <div className="flex flex-col lg:flex-row gap-8 lg:items-end justify-between shrink-0">
          <Heading
            title="The salt trail"
            subhead="From one Airstream to three countries. Every stop since 2014."
            size="text-6xl sm:text-7xl xl:text-8xl"
          />
          <div className="flex items-end gap-6" data-reveal>
            <BrandArt name="lockup" title="SALT" className="w-48 xl:w-56 h-auto text-salt" />
            <Button href="/our-story" variant="inverse" className="hidden lg:inline-flex">
              The full story →
            </Button>
          </div>
        </div>

        {/* Desktop: route map */}
        <div className="relative mt-6 hidden lg:block flex-1 min-h-0" data-trail-map>
          <svg viewBox="0 0 1000 600" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <defs>
              {/* reveal mask: drawn from 0 → 1 as the section scrolls */}
              <mask id="trail-reveal" maskUnits="userSpaceOnUse" x="-50" y="-50" width="1100" height="700">
                <path
                  d={trailPath}
                  fill="none"
                  stroke="#fff"
                  strokeWidth="60"
                  pathLength={1}
                  strokeDasharray="1 1"
                  strokeDashoffset="0"
                  data-trail-mask
                />
              </mask>
            </defs>
            {/* faint route ahead */}
            <path d={trailPath} fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="10 10" strokeLinecap="round" vectorEffect="non-scaling-stroke" opacity=".22" data-trail-route />
            {/* lit route behind */}
            <path d={trailPath} fill="none" stroke="currentColor" strokeWidth="3.5" strokeDasharray="10 10" strokeLinecap="round" vectorEffect="non-scaling-stroke" mask="url(#trail-reveal)" />
          </svg>
          {/* the marker riding the head of the trail */}
          <span
            data-trail-dot
            aria-hidden="true"
            className="absolute z-20 hidden w-4 h-4 -ml-2 -mt-2 rounded-full bg-salt shadow-[0_0_0_4px_var(--salt-black),0_0_0_6px_var(--salt-white)]"
          />
          <ol className="relative grid grid-cols-4 grid-rows-2 h-full">
            {journey.map((stop, i) => (
              <StopCell key={stop.place} i={i} label={stop.place} sub={stop.year}>
                <JourneyIcon name={stop.icon} className={stop.icon === "truck" ? "w-28 h-auto" : "w-20 h-20"} />
              </StopCell>
            ))}
            <StopCell i={journey.length} label="Where next, Salters?" sub="Stay tuned">
              <span className="display grid place-items-center w-20 h-20 rounded-full border-2 border-dashed border-salt text-5xl pt-1">
                ?
              </span>
            </StopCell>
          </ol>
        </div>

        {/* Mobile / tablet: vertical trail */}
        <ol className="mt-12 lg:hidden border-l-2 border-dashed border-salt/60 ml-8">
          {journey.map((stop) => (
            <li key={stop.place} className="relative flex items-center gap-5 py-4 -ml-8" data-reveal>
              <span className="grid place-items-center w-16 h-16 shrink-0 bg-ink">
                <JourneyIcon name={stop.icon} className={stop.icon === "truck" ? "w-16 h-auto" : "w-14 h-14"} />
              </span>
              <span>
                <span className="display block text-3xl">{stop.place}</span>
                <span className="display block text-xl text-salt/60">{stop.year}</span>
              </span>
            </li>
          ))}
          <li className="relative flex items-center gap-5 py-4 -ml-8" data-reveal>
            <span className="display grid place-items-center w-16 h-16 shrink-0 bg-ink rounded-full border-2 border-dashed border-salt text-4xl pt-1">
              ?
            </span>
            <span className="display text-3xl">Where next, Salters?</span>
          </li>
        </ol>

        <div className="mt-12 lg:hidden" data-reveal>
          <Button href="/our-story" variant="inverse">
            The full story →
          </Button>
        </div>
      </div>
    </section>
  );
}

/* 7. Truck hire ----------------------------------------------------- */
export function TruckHire() {
  return (
    <section className="stripes-diag py-16 sm:py-24 overflow-x-clip">
      <div className={wrap}>
        <div className="relative bg-ink text-salt p-8 sm:p-14 lg:p-20 shadow-[0_0_0_4px_var(--salt-white)] max-w-4xl">
          <Sticker icon="fries" size={110} tilt={12} inverse className="absolute -top-10 -right-4 sm:-right-10" />
          <Heading title={truckHire.headline} subhead={truckHire.subhead} />
          <p className="mt-6 max-w-xl text-lg text-salt/80" data-reveal>
            {truckHire.body}
          </p>
          <div className="mt-10 flex flex-wrap gap-3" data-reveal>
            <Button href="/catering" variant="inverse">
              Book the truck
            </Button>
            <Button href={truckHire.whatsapp} variant="ghost">
              WhatsApp us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 8. Franchise ------------------------------------------------------ */
export function Franchise() {
  return (
    <section className={`${wrap} py-24 sm:py-32`}>
      <div className="grid gap-14 lg:grid-cols-2 items-center">
        <div>
          <Heading title={franchise.headline} subhead={franchise.subhead} />
          <p className="mt-6 max-w-lg text-lg" data-reveal>
            SALT has the freedom to travel and pop up in unexpected places. If you have the right spot and the
            appetite, let&apos;s talk.
          </p>
          <div className="mt-10" data-reveal>
            <Button href="/franchise">Partner with us →</Button>
          </div>
        </div>
        <dl className="grid sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 border-2 border-ink">
          {franchise.stats.map((s) => (
            <div key={s.label} className="p-6 border-ink [&:not(:last-child)]:border-b-2 sm:[&:not(:last-child)]:border-b-0 sm:[&:not(:last-child)]:border-r-2 lg:[&:not(:last-child)]:border-r-0 lg:[&:not(:last-child)]:border-b-2 xl:[&:not(:last-child)]:border-b-0 xl:[&:not(:last-child)]:border-r-2" data-reveal>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="display block text-[clamp(3.5rem,5.5vw,5.5rem)]">{s.value}</span>
                <span className="mt-2 block font-medium">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* 9. Social --------------------------------------------------------- */
export function Social() {
  const tiles = ["burger", "fries", "drink", "ice-cream", "salt-shaker", "burger"] as const;
  return (
    <section className="pb-24 sm:pb-32">
      <div className="bg-ink text-salt py-3">
        <Marquee
          reverse
          speed={25}
          items={Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="display text-4xl px-6 pt-1">
              Follow the salt <span className="opacity-50">✦</span> {social.handle}
            </span>
          ))}
        />
      </div>
      <div className={`${wrap} mt-14`}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <Heading title="Seen on the feed" subhead="Pop-ups, drops and the odd surprise. Usually first on Instagram." />
          <div className="flex gap-3" data-reveal>
            <Button href={social.instagram} variant="outline">
              Instagram
            </Button>
            <Button href={social.tiktok} variant="outline">
              TikTok
            </Button>
          </div>
        </div>
        <ul className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {tiles.map((t, i) => (
            <li key={i} data-reveal>
              <Link href={social.instagram} aria-label={`Instagram post ${i + 1}`} className="block group">
                <PhotoSlot icon={t} label="Post" className="aspect-square transition-transform duration-300 group-hover:scale-[0.97]" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
