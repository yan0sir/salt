// The five SALT brand icons. Burger, ice cream, fries and drink follow the round SALT badge
// (assets/reference/salt-badge-icons.png); the salt shaker is traced from the truck. Sources: /assets/icons/*.svg
import type { SVGProps } from "react";

export type BrandIconName = "burger" | "fries" | "drink" | "ice-cream" | "salt-shaker";

const paths: Record<BrandIconName, React.ReactNode> = {
  burger: (
    <>
      <path fill="currentColor" stroke="none" d="M6 19.4C6 10.4 14 4 24 4S42 10.4 42 19.4Z"/>
      <path strokeWidth="1.7" strokeLinejoin="miter" d="M5.6 22.65L7.15 24.75L8.7 22.65L10.25 24.75L11.8 22.65L13.35 24.75L14.9 22.65L16.45 24.75L18 22.65L19.55 24.75L21.1 22.65L22.65 24.75L24.2 22.65L25.75 24.75L27.3 22.65L28.85 24.75L30.4 22.65L31.95 24.75L33.5 22.65L35.05 24.75L36.6 22.65L38.15 24.75L39.7 22.65L41.25 24.75"/>
      <rect fill="currentColor" stroke="none" x="4.8" y="28.9" width="38.4" height="5.4" rx="2.7"/>
      <path fill="currentColor" stroke="none" d="M5.8 37H42.2A1 1 0 0 1 43.2 38V40.4A3.6 3.6 0 0 1 39.6 44H8.4A3.6 3.6 0 0 1 4.8 40.4V38A1 1 0 0 1 5.8 37Z"/>
    </>
  ),
  fries: (
    <>
      <path strokeWidth="1.5" d="M14.68 27.32L10.78 8.92A1.55 1.55 0 0 1 13.82 8.28L17.72 26.68M17.66 27.19L15.06 5.59A1.55 1.55 0 0 1 18.14 5.21L20.74 26.81M20.85 27.08L19.65 3.48A1.55 1.55 0 0 1 22.75 3.32L23.95 26.92M24.05 26.92L25.25 3.32A1.55 1.55 0 0 1 28.35 3.48L27.15 27.08M27.26 26.81L29.86 5.21A1.55 1.55 0 0 1 32.94 5.59L30.34 27.19M30.28 26.68L34.18 8.28A1.55 1.55 0 0 1 37.22 8.92L33.32 27.32"/>
      <path fill="currentColor" stroke="none" d="M11.6 23.4C17.4 27.6 30.6 27.6 36.4 23.4L33.8 45.8H14.2Z"/>
    </>
  ),
  drink: (
    <>
      <path d="M14.2 17.6C14.2 11.6 18.6 7 24 7S33.8 11.6 33.8 17.6"/>
      <rect x="11.2" y="17.6" width="25.6" height="4.8" rx="2"/>
      <path d="M13.6 22.4L16 45.2H32L34.4 22.4"/>
      <path strokeWidth="1.6" d="M11.8 2.6C15.8 3.4 18.5 5.6 19.9 8.6L26.6 41.4"/>
    </>
  ),
  "ice-cream": (
    <>
      <path d="M14.6 20.4C13 19.5 13.1 16.5 15.6 15.6C15.4 13.2 16.9 11.6 18.9 11.2C18.8 8.6 20.6 6.6 23 6.1C22.8 4.9 23.4 3.4 24.6 2.4C25.2 3.7 25.9 4.9 26.5 6.2C28.9 6.9 30.2 9 29.7 11.3C31.7 11.9 33 13.6 32.6 15.7C35.1 16.7 35.2 19.6 33.6 20.4"/>
      <path strokeWidth="1.4" d="M15.6 15.6C20 18 27.5 17.8 32.6 15.7M18.9 11.2C22.2 13 26.7 12.9 29.7 11.3M23 6.1C24.2 6.9 25.5 6.8 26.5 6.2"/>
      <path d="M14 20.4H34.2M15.4 20.4L24.2 45.6L32.9 20.4"/>
      <path strokeWidth="1.1" d="M30.7 20.4L31.81 23.57M27.41 20.4L30.17 28.3M24.13 20.4L28.54 33.03M30.79 20.4L23.14 42.57M20.85 20.4L26.91 37.76M27.51 20.4L21.49 37.84M17.56 20.4L25.28 42.48M24.23 20.4L19.84 33.12M20.96 20.4L18.19 28.4M17.68 20.4L16.54 23.68"/>
    </>
  ),
  "salt-shaker": (
    <>
      <path d="M17.2 12.7V7.2C17.2 4.8 18.8 3.2 21.4 3.2H30C32.4 3.2 33.7 4.8 33.7 7.2V12.7" />
      <g fill="currentColor" stroke="none">
        <circle cx="21.6" cy="8.2" r="1.25" />
        <circle cx="29.3" cy="8" r="1.25" />
        <circle cx="27" cy="25.4" r="1.35" />
        <circle cx="20.6" cy="34" r="1.35" />
      </g>
      <rect x="14.2" y="12.7" width="21.2" height="3.8" rx="1.9" />
      <path d="M15.3 16.6L12.9 40.2C12.8 42.3 14 43.4 16 43.5L31.3 44C33.3 44 34.2 43 34.2 41V16.6" />
      <path d="M26.9 25.3C26.7 23.6 25.6 22.6 24.1 22.6C22.4 22.6 21.4 23.8 21.4 25.5C21.4 27.6 22.6 28.9 23.8 30.2C25.1 31.5 26.4 32.8 26.4 34.9C26.4 36.8 25.3 38 23.6 38C21.9 38 20.6 36.8 20.6 34.2" />
    </>
  ),
};

type Props = SVGProps<SVGSVGElement> & { name: BrandIconName; size?: number | string; strokeWidth?: number };

export function BrandIcon({ name, size = 48, strokeWidth = 2, ...rest }: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}

export const brandIconNames: BrandIconName[] = ["burger", "fries", "drink", "ice-cream", "salt-shaker"];
