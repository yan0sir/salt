"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { nav } from "@/content/home";
import { OrderButton } from "@/components/OrderPicker";
import { buttonClass } from "@/components/ui";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background,padding,box-shadow] duration-300 ${
          scrolled ? "bg-paper/95 backdrop-blur py-2 shadow-[0_2px_0_var(--salt-black)]" : "py-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 sm:px-8">
          <Link href="/" aria-label="SALT home" className="shrink-0">
            <Image
              src="/brand/salt-logo-black.png"
              alt="SALT"
              width={229}
              height={117}
              priority
              className={`h-auto transition-[width] duration-300 ${scrolled ? "w-16" : "w-20 sm:w-24"}`}
            />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="display text-2xl hover:underline underline-offset-4 decoration-2">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <OrderButton className={`${buttonClass("solid")} !text-xl !px-5 !pt-2.5 !pb-2`} />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className={`lg:hidden ${buttonClass("outline")} !text-xl !px-4 !pt-2.5 !pb-2`}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu: full-screen striped overlay */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-50 flex flex-col bg-ink text-salt transition-[opacity,visibility] duration-300 lg:hidden ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <div className="stripes-v h-4 shrink-0" />
        <div className="flex items-center justify-between px-4 py-4">
          <Image src="/brand/salt-logo-white.png" alt="SALT" width={229} height={117} className="w-20 h-auto" />
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="display text-xl px-4 pt-2.5 pb-2 border-2 border-salt"
          >
            Close
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 px-4">
          <ul className="flex flex-col gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setMenuOpen(false)} className="display block text-7xl py-1">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="p-4">
          <OrderButton className="display w-full text-3xl pt-4 pb-3 bg-salt text-ink" />
        </div>
      </div>
    </>
  );
}
