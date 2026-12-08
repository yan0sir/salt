// The five SALT brand icons, traced from the truck (source: /assets/icons/*.svg).
import type { SVGProps } from "react";
import { burgerOfficial } from "@/components/icons/BrandArt";

export type BrandIconName = "burger" | "fries" | "drink" | "ice-cream" | "salt-shaker";

const paths: Record<BrandIconName, React.ReactNode> = {
  // Official burger artwork (client file), fitted to the 48 grid
  burger: (
    <path
      fill="currentColor"
      stroke="none"
      fillRule="evenodd"
      transform="translate(5.87 3.00) scale(0.2093)"
      d={burgerOfficial.d}
    />
  ),
  fries: (
    <>
      <path d="M15.3 17V8.8C15.3 7.3 15.9 6.6 17.5 6.6C19.1 6.6 19.9 7.2 19.9 8.8L19.5 15.5" />
      <path d="M22.9 11.5V8C22.9 7 23.5 6.6 24.5 6.6H26.1C27 6.6 27.5 7.2 27.5 8L27 15" />
      <path d="M29.6 15.2L30.2 8.8C30.4 7.2 31.2 6.5 32.6 6.5C34.2 6.5 34.9 7.4 34.7 9.1L33.9 16.8" />
      <path d="M10.6 19.4H37" />
      <path d="M10.6 19.4L11.6 40.3C15.5 39.2 20 38.8 24 38.9C27 39 29.5 39.6 31.6 41L37.1 18.6" />
    </>
  ),
  drink: (
    <>
      <path d="M23 10.5V8.3C23 7.7 22.6 7.3 22 7.3H17.4C16.8 7.3 16.5 7 16.5 6.4V5.3C16.5 4.8 16.9 4.4 17.4 4.4H24.4C25 4.4 25.4 4.8 25.4 5.4V11" />
      <rect x="12.3" y="13.1" width="23.3" height="3.9" rx="1.8" />
      <path d="M14 17V42.8H30.3L33.6 17" />
      <path d="M15 29.6C16.6 28 18.6 27.2 20.6 27.3C22.9 27.4 24 29.5 25.6 30.3C27.1 31 28.8 30.9 30.2 30.6" />
    </>
  ),
  "ice-cream": (
    <>
      <path d="M11.8 20C10.6 17 12.2 13.2 15.6 12.6C16.6 7.6 20 4 24 4C28 4 31.4 7.6 32.4 12.6C35.8 13.2 37.4 17 36.2 20Z" />
      <path d="M15.6 12.6C17.2 12.8 18.4 13.9 18.7 15.4M32.4 12.6C30.8 12.8 29.6 13.9 29.3 15.4" />
      <path d="M14 20L24 44L34 20" />
      <path d="M20.5 20L27.25 36.2M27 20L30.5 28.4M27.5 20L20.75 36.2M21 20L17.5 28.4" />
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
