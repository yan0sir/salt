// Landmark icons for the SALT trail, after the illustrated takeaway bag (assets/reference/journey-bag.png).
// Same 48 grid and 2px round stroke as the brand icons.
import { BrandIcon } from "@/components/icons/BrandIcon";
import { BrandArt } from "@/components/icons/BrandArt";

export type JourneyIconName = "shaker" | "kite" | "trees" | "fort" | "burj" | "truck" | "burger";

const line: Record<"kite" | "trees" | "fort" | "burj", React.ReactNode> = {
  kite: (
    <>
      {/* crescent kite, lines, rider on a board, wave */}
      <path d="M5 15C8 7.5 16 3 25 4C19 6.5 13.5 10.5 10.5 17Z" />
      <path d="M8 16L31.5 27M25 4L31.5 27" strokeWidth="1.2" />
      <circle cx="35" cy="23" r="1.9" fill="currentColor" stroke="none" />
      <path d="M31.5 27L34 26.5L33.5 32.5L30 37.5M33.5 32.5L37.5 37" />
      <path d="M25.5 39.5C31 40.5 37 39.5 42.5 37" />
      <path d="M5 44C8 44 8 42.5 11 42.5S14 44 17 44S20 42.5 23 42.5" />
    </>
  ),
  trees: (
    <>
      <circle cx="14" cy="23" r="6" />
      <circle cx="26" cy="15" r="8" />
      <circle cx="37" cy="26" r="5" />
      <path d="M14 29V40M26 23V40M37 31V40M5 40H43" />
    </>
  ),
  fort: (
    <>
      <path d="M8 40V14H16V40M32 40V14H40V40" />
      <path d="M8 14V10.5H10.7V13H13.3V10.5H16V14M32 14V10.5H34.7V13H37.3V10.5H40V14" />
      <path d="M16 22H32M20 40V31A4 4 0 0 1 28 31V40M12 20V23M36 20V23M5 40H43" />
    </>
  ),
  burj: (
    <>
      <path d="M24 3V10" />
      <path d="M22 10H26V18H28V26H30V34H32V42H16V34H18V26H20V18H22Z" />
      <path d="M10 42H38" />
    </>
  ),
};

export function JourneyIcon({ name, className = "" }: { name: JourneyIconName; className?: string }) {
  if (name === "shaker") return <BrandIcon name="salt-shaker" className={className} />;
  if (name === "burger") return <BrandIcon name="burger" className={className} />;
  if (name === "truck") return <BrandArt name="truck" className={className} />;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {line[name]}
    </svg>
  );
}
