// Home page content. Shaped to move into Sanity later (see implementation-plan.md, Phase 3).
// Anything marked TBD is a placeholder waiting on client input.
import type { BrandIconName } from "@/components/icons/BrandIcon";
import type { JourneyIconName } from "@/components/icons/JourneyIcon";

export type CountryCode = "uae" | "ksa" | "qatar";

export const countries: { code: CountryCode; name: string; short: string }[] = [
  { code: "uae", name: "United Arab Emirates", short: "UAE" },
  { code: "ksa", name: "Saudi Arabia", short: "KSA" },
  { code: "qatar", name: "Qatar", short: "Qatar" },
];

// TBD: delivery apps + links per country (client to supply).
export const deliveryApps: Record<CountryCode, { name: string; href: string }[]> = {
  uae: [],
  ksa: [],
  qatar: [],
};

// TBD: real branches. Placeholder cards keep the layout honest until then.
export const branches: Record<CountryCode, { name: string; area: string; hours: string; mapHref: string }[]> = {
  uae: [
    { name: "Branch name TBD", area: "Dubai", hours: "Daily · hours TBD", mapHref: "#" },
    { name: "Branch name TBD", area: "Abu Dhabi", hours: "Daily · hours TBD", mapHref: "#" },
  ],
  ksa: [{ name: "Branch name TBD", area: "Riyadh", hours: "Daily · hours TBD", mapHref: "#" }],
  qatar: [{ name: "Branch name TBD", area: "Doha", hours: "Daily · hours TBD", mapHref: "#" }],
};

export const nav = [
  { label: "Menu", href: "/menu" },
  { label: "Locations", href: "/locations" },
  { label: "Our Story", href: "/our-story" },
  { label: "Catering", href: "/catering" },
  { label: "Franchise", href: "/franchise" },
];

export const hero = {
  headline: ["Small buns.", "Big deal."],
  subhead: "Burger sliders since 2014. Born in an Airstream on Kite Beach, now popping up across the GCC.",
};

export const marqueeWords = ["Happy salting", "Sliders", "Since 2014", "Kite Beach", "Pop up anywhere", "UAE", "KSA", "Qatar"];

export const manifesto = {
  kicker: "Never just about a food truck",
  headline: "Doing simple things in the greatest way.",
  body: "SALT is built on the energy to constantly upstage ourselves, creating a sense of unpredictability that keeps people coming back. We celebrate the comfortable, the familiar and the classic, reimagined through creative experiences that stick with you.",
};

// TBD: signature dishes (client to supply names, copy and cut-out photos).
export const signatures: { name: string; note: string; icon: BrandIconName }[] = [
  { name: "Signature slider TBD", note: "The one that started it all", icon: "burger" },
  { name: "Signature slider TBD", note: "Upstaging the original", icon: "burger" },
  { name: "Side TBD", note: "Salted, obviously", icon: "fries" },
  { name: "Drink TBD", note: "Cold, loud, refreshing", icon: "drink" },
  { name: "Dessert TBD", note: "Save room. Seriously.", icon: "ice-cream" },
];

// Milestones from the SALT takeaway bag (assets/reference/journey-bag.png).
// Kite Beach is 2014 per the client's story (the bag says 2015).
// TBD: the year SALT opened in Qatar (not on the bag).
export const journey: { year: string; place: string; icon: JourneyIconName }[] = [
  { year: "2014", place: "Kite Beach", icon: "kite" },
  { year: "2015", place: "Abu Dhabi", icon: "trees" },
  { year: "2016", place: "Ajman", icon: "fort" },
  { year: "2016", place: "Dubai Mall", icon: "burj" },
  { year: "2017", place: "Al Khobar, KSA", icon: "truck" },
  { year: "Year TBD", place: "Qatar", icon: "burger" },
];

export const truckHire = {
  headline: "Pass the salt.",
  subhead: "Catering and truck hire that turns up anywhere.",
  body: "Weddings, launches, office takeovers, festivals. We bring the sliders and the energy, you bring the crowd.",
  whatsapp: "#", // TBD: WhatsApp number
};

export const franchise = {
  headline: "Worth its salt.",
  subhead: "Partner with a GCC original.",
  stats: [
    { value: "2014", label: "Started on Kite Beach" },
    { value: "3", label: "Countries and counting" },
    { value: "1", label: "Airstream that started it all" },
  ],
};

export const social = {
  handle: "@findsalt", // TBD: confirm handle
  instagram: "#",
  tiktok: "#",
};
