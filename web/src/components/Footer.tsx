import Link from "next/link";
import { BrandArt } from "@/components/icons/BrandArt";
import { SloganBand } from "@/components/SloganBand";
import { NeonSign } from "@/components/NeonSign";
import { countries, nav, social } from "@/content/home";
import { BrandIcon, brandIconNames } from "@/components/icons/BrandIcon";

export function Footer() {
  return (
    <footer className="bg-ink text-salt">
      <div className="stripes-v h-5" />
      <SloganBand tone="dark" className="pt-6" />
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-16 grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <BrandArt name="lockup" title="SALT" className="w-48 h-auto" />
          <p className="mt-5 max-w-xs text-salt/75">
            Simple things, done greatly. Since 2014, from an Airstream on Kite Beach.
          </p>
          <div className="mt-6 flex gap-3 text-salt/80">
            {brandIconNames.map((n) => (
              <BrandIcon key={n} name={n} size={32} />
            ))}
          </div>
        </div>

        <div>
          <p className="label text-salt/60">Explore</p>
          <ul className="mt-4 grid gap-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="display text-2xl hover:underline underline-offset-4">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/careers" className="display text-2xl hover:underline underline-offset-4">
                Careers
              </Link>
            </li>
            <li>
              <Link href="/contact" className="display text-2xl hover:underline underline-offset-4">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="label text-salt/60">Find SALT in</p>
          <ul className="mt-4 grid gap-2">
            {countries.map((c) => (
              <li key={c.code}>
                <Link href={`/locations?country=${c.code}`} className="display text-2xl hover:underline underline-offset-4">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label text-salt/60">Follow</p>
          <ul className="mt-4 grid gap-2">
            <li>
              <a href={social.instagram} className="display text-2xl hover:underline underline-offset-4">
                Instagram
              </a>
            </li>
            <li>
              <a href={social.tiktok} className="display text-2xl hover:underline underline-offset-4">
                TikTok
              </a>
            </li>
          </ul>
          <p className="mt-4 text-salt/75">{social.handle}</p>
        </div>
      </div>
      <NeonSign />
      <div className="border-t border-salt/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 py-6 flex flex-col sm:flex-row gap-3 justify-between text-sm text-salt/60">
          <p>© {new Date().getFullYear()} SALT. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/legal/privacy" className="hover:text-salt">
              Privacy
            </Link>
            <Link href="/legal/terms" className="hover:text-salt">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
