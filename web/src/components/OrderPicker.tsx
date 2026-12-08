"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { countries, deliveryApps, type CountryCode } from "@/content/home";
import { BrandIcon } from "@/components/icons/BrandIcon";

const STORAGE_KEY = "salt-country";

type Ctx = { open: () => void };
const OrderContext = createContext<Ctx>({ open: () => {} });
export const useOrder = () => useContext(OrderContext);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [country, setCountry] = useState<CountryCode | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as CountryCode | null;
      if (saved && countries.some((c) => c.code === saved)) setCountry(saved);
    } catch {}
  }, []);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (isOpen && !d.open) d.showModal();
    if (!isOpen && d.open) d.close();
  }, [isOpen]);

  const choose = (code: CountryCode) => {
    setCountry(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {}
  };

  const open = useCallback(() => setOpen(true), []);
  const apps = country ? deliveryApps[country] : [];

  return (
    <OrderContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialog.current && setOpen(false)}
        className="m-auto w-[min(92vw,520px)] bg-paper text-ink p-0 backdrop:bg-ink/70 border-2 border-ink"
        aria-labelledby="order-title"
      >
        <div className="awning-wrap">
        <div className="awning" />
      </div>
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="order-title" className="display text-5xl">
                Order now
              </h2>
              <p className="mt-1 font-medium">Where are you eating today?</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="label border-2 border-ink px-3 py-2 transition-[transform,box-shadow] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-salt hover:shadow-[4px_4px_0_var(--salt-black)]"
              aria-label="Close"
            >
              Close
            </button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Country">
            {countries.map((c) => (
              <button
                key={c.code}
                type="button"
                role="radio"
                aria-checked={country === c.code}
                onClick={() => choose(c.code)}
                className={`display text-2xl py-3 border-2 border-ink transition-colors ${
                  country === c.code ? "bg-ink text-salt" : "hover:bg-ink/5"
                }`}
              >
                {c.short}
              </button>
            ))}
          </div>

          <div className="mt-6 min-h-28">
            {!country && <p className="text-grey-600">Pick a country to see our delivery partners.</p>}
            {country && apps.length > 0 && (
              <ul className="grid gap-2">
                {apps.map((a) => (
                  <li key={a.name}>
                    <a
                      href={a.href}
                      target="_blank"
                      rel="noreferrer"
                      className="display flex items-center justify-between text-3xl border-2 border-ink px-4 pt-3 pb-2 bg-paper transition-[transform,box-shadow] hover:-translate-x-1 hover:-translate-y-1 hover:bg-salt hover:shadow-[6px_6px_0_var(--salt-black)]"
                    >
                      {a.name} <span aria-hidden>→</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {country && apps.length === 0 && (
              <div className="flex items-center gap-4 border-2 border-dashed border-ink p-4">
                <BrandIcon name="burger" size={56} />
                <p className="font-medium">
                  Delivery partners for {countries.find((c) => c.code === country)?.name} are coming soon.
                </p>
              </div>
            )}
          </div>
        </div>
      </dialog>
    </OrderContext.Provider>
  );
}

export function OrderButton({ className = "", children = "Order now" }: { className?: string; children?: React.ReactNode }) {
  const { open } = useOrder();
  return (
    <button type="button" onClick={open} className={className}>
      {children}
    </button>
  );
}
