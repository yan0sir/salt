import Link from "next/link";
import { BrandIcon, type BrandIconName } from "@/components/icons/BrandIcon";

/* ---------- Button ---------- */
type ButtonProps = {
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "outline" | "inverse" | "ghost";
  children: React.ReactNode;
  className?: string;
};

// Hover matches the location cards: lift up-left onto a hard, high-contrast shadow.
const base =
  "display inline-flex items-center justify-center gap-2 px-6 pt-3.5 pb-3 text-xl tracking-wide border-2 transition-[transform,background,color,box-shadow] duration-200 hover:-translate-x-1 hover:-translate-y-1 active:translate-x-0 active:translate-y-0 active:shadow-none";
const variants = {
  // on light backgrounds
  solid: "bg-ink text-salt border-ink hover:bg-salt hover:text-ink hover:shadow-[6px_6px_0_var(--salt-black)]",
  outline: "bg-transparent text-ink border-ink hover:bg-salt hover:shadow-[6px_6px_0_var(--salt-black)]",
  // on dark backgrounds
  inverse: "bg-salt text-ink border-salt hover:bg-ink hover:text-salt hover:shadow-[6px_6px_0_var(--salt-white)]",
  ghost: "bg-transparent text-salt border-salt hover:bg-salt hover:text-ink hover:shadow-[6px_6px_0_var(--salt-white)]",
};

export type ButtonVariant = keyof typeof variants;
export const buttonClass = (variant: ButtonVariant = "solid") => `${base} ${variants[variant]}`;

export function Button({ href, onClick, variant = "solid", children, className = "" }: ButtonProps) {
  const cls = `${buttonClass(variant)} ${className}`;
  if (href) {
    const external = href.startsWith("http");
    return (
      <Link href={href} className={cls} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

/* ---------- Section heading: ALL-CAPS line + witty subhead ---------- */
export function Heading({
  title,
  subhead,
  as: Tag = "h2",
  className = "",
  size = "text-6xl sm:text-7xl lg:text-8xl",
}: {
  title: string;
  subhead?: string;
  as?: "h1" | "h2";
  className?: string;
  size?: string;
}) {
  return (
    <div className={className}>
      <Tag className={`display ${size}`} data-reveal>
        {title}
      </Tag>
      {subhead && (
        <p className="mt-3 text-lg sm:text-xl font-medium opacity-80" data-reveal>
          {subhead}
        </p>
      )}
    </div>
  );
}

/* ---------- Sticker: brand icon in a round black badge ---------- */
export function Sticker({
  icon,
  size = 96,
  tilt = 0,
  className = "",
  inverse = false,
}: {
  icon: BrandIconName;
  size?: number;
  tilt?: number;
  className?: string;
  inverse?: boolean;
}) {
  const colors = inverse
    ? "bg-salt text-ink shadow-[0_0_0_3px_var(--salt-white),0_0_0_6px_var(--salt-black)]"
    : "bg-ink text-salt shadow-[0_0_0_3px_var(--salt-black),0_0_0_6px_var(--salt-white),0_0_0_8px_var(--salt-black)]";
  return (
    <span
      className={`sticker inline-grid place-items-center rounded-full ${colors} ${className}`}
      style={{ width: size, height: size, transform: `rotate(${tilt}deg)`, ["--tilt" as string]: `${tilt}deg` }}
      data-sticker
    >
      <BrandIcon name={icon} size={size * 0.62} />
    </span>
  );
}

/* ---------- Marquee ---------- */
export function Marquee({
  items,
  className = "",
  speed = 30,
  reverse = false,
}: {
  items: React.ReactNode[];
  className?: string;
  speed?: number;
  reverse?: boolean;
}) {
  const track = (hidden: boolean) => (
    <div className="marquee__track" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <span key={i} className="flex items-center">
          {item}
        </span>
      ))}
    </div>
  );
  return (
    <div
      className={`marquee ${reverse ? "marquee--reverse" : ""} ${className}`}
      style={{ ["--marquee-speed" as string]: `${speed}s` }}
    >
      {track(false)}
      {track(true)}
    </div>
  );
}

/* ---------- Photo slot: stands in for photography until the shoot ---------- */
export function PhotoSlot({ icon, label, className = "" }: { icon: BrandIconName; label: string; className?: string }) {
  return (
    <div className={`relative grid place-items-center overflow-hidden stripes-diag ${className}`}>
      <span className="grid place-items-center rounded-full bg-paper text-ink w-[58%] aspect-square shadow-[0_0_0_3px_var(--salt-black)]">
        <BrandIcon name={icon} className="w-[62%] h-auto" />
      </span>
      <span className="label absolute bottom-2 left-2 bg-ink text-salt px-2 py-1 text-[10px]">{label}</span>
    </div>
  );
}
