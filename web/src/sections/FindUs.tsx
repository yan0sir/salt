"use client";

import { useState } from "react";
import { branches, countries, type CountryCode } from "@/content/home";
import { Button, Heading } from "@/components/ui";
import { BrandIcon } from "@/components/icons/BrandIcon";

/* 6. Find us: country tabs + branch cards --------------------------- */
export function FindUs() {
  const [active, setActive] = useState<CountryCode>("uae");

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-8 py-24 sm:py-32">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <Heading title="We moved. Again." subhead="Find your nearest SALT." />
        <div role="tablist" aria-label="Country" className="flex border-2 border-ink self-start lg:self-auto" data-reveal>
          {countries.map((c) => (
            <button
              key={c.code}
              role="tab"
              id={`tab-${c.code}`}
              aria-selected={active === c.code}
              aria-controls={`panel-${c.code}`}
              onClick={() => setActive(c.code)}
              className={`display text-2xl px-6 pt-3 pb-2 transition-colors [&:not(:last-child)]:border-r-2 border-ink ${
                active === c.code ? "bg-ink text-salt" : "hover:bg-ink/5"
              }`}
            >
              {c.short}
            </button>
          ))}
        </div>
      </div>

      {countries.map((c) => (
        <div
          key={c.code}
          role="tabpanel"
          id={`panel-${c.code}`}
          aria-labelledby={`tab-${c.code}`}
          hidden={active !== c.code}
          className="mt-10"
        >
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {branches[c.code].map((b, i) => (
              <li key={i} className="group border-2 border-ink bg-salt p-6 flex flex-col gap-4 hover:shadow-[6px_6px_0_var(--salt-black)] hover:-translate-y-1 transition-[transform,box-shadow]">
                <div className="flex items-start justify-between">
                  <span className="label">{c.name}</span>
                  <BrandIcon name="burger" size={40} />
                </div>
                <div>
                  <p className="display text-5xl">{b.area}</p>
                  <p className="mt-1 font-medium">{b.name}</p>
                  <p className="text-grey-600">{b.hours}</p>
                </div>
                <a href={b.mapHref} className="label mt-auto underline underline-offset-4">
                  Get directions →
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="mt-10">
        <Button href="/locations" variant="outline">
          All locations →
        </Button>
      </div>
    </section>
  );
}
