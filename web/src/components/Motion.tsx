"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Page-wide motion. Elements opt in with data attributes:
 *  - data-reveal       fade + rise when scrolled into view
 *  - data-sticker      pop in with a little overshoot
 *  - data-polaroid     drop in and settle at its tilt
 *  - data-hero-*       hero entrance sequence
 * Everything is skipped for prefers-reduced-motion.
 */
export function Motion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // ?motion=off skips all animation (handy for QA screenshots)
      if (new URLSearchParams(window.location.search).get("motion") === "off") return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Hero entrance
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-hero-line]", { yPercent: 110, duration: 0.7, stagger: 0.08 })
          .from("[data-hero-dish]", { y: -120, rotate: -12, opacity: 0, duration: 0.9, ease: "bounce.out" }, "-=0.4")
          .from("[data-hero-copy]", { y: 20, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.6")
          .from("[data-hero] [data-sticker]", { scale: 0, duration: 0.5, stagger: 0.07, ease: "back.out(2.2)" }, "-=0.5");

        // Scroll reveals (outside the hero)
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          if (el.closest("[data-hero]")) return;
          gsap.from(el, {
            y: 32,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-sticker]").forEach((el) => {
          if (el.closest("[data-hero]")) return;
          gsap.from(el, {
            scale: 0,
            duration: 0.5,
            ease: "back.out(2.2)",
            scrollTrigger: { trigger: el, start: "top 92%" },
          });
        });

        ScrollTrigger.batch("[data-polaroid]", {
          start: "top 88%",
          onEnter: (batch) =>
            gsap.from(batch, { y: -80, opacity: 0, rotate: 0, duration: 0.7, stagger: 0.1, ease: "back.out(1.4)" }),
          once: true,
        });
      });

      // Salt trail (desktop): pin the section and light the route as you scroll
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const section = document.querySelector<HTMLElement>("[data-trail]");
        const route = section?.querySelector<SVGPathElement>("[data-trail-route]");
        const mask = section?.querySelector<SVGPathElement>("[data-trail-mask]");
        const dot = section?.querySelector<HTMLElement>("[data-trail-dot]");
        if (!section || !route || !mask || !dot) return;
        const stops = gsap.utils.toArray<HTMLElement>("[data-trail-stop]", section);

        // where each stop sits along the route (0–1), found by sampling the path
        const total = route.getTotalLength();
        const samples = Array.from({ length: 801 }, (_, i) => {
          const p = route.getPointAtLength((i / 800) * total);
          return { t: i / 800, x: p.x, y: p.y };
        });
        const at = stops.map((el) => {
          const x = Number(el.dataset.x), y = Number(el.dataset.y);
          return samples.reduce((best, s) => ((s.x - x) ** 2 + (s.y - y) ** 2 < (best.x - x) ** 2 + (best.y - y) ** 2 ? s : best)).t;
        });

        section.classList.add("trail-armed");
        dot.classList.remove("hidden");
        const state = { p: 0 };
        const render = () => {
          mask.style.strokeDashoffset = String(1 - state.p);
          const pt = route.getPointAtLength(state.p * total);
          dot.style.left = `${pt.x / 10}%`;
          dot.style.top = `${pt.y / 6}%`;
          stops.forEach((el, i) => el.classList.toggle("is-lit", state.p >= at[i] - 0.004));
        };
        render();

        gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: render,
          scrollTrigger: { trigger: section, start: "top top", end: "+=1800", pin: true, scrub: 0.6, anticipatePin: 1 },
        });

        return () => {
          section.classList.remove("trail-armed");
          dot.classList.add("hidden");
          mask.style.strokeDashoffset = "0";
          stops.forEach((el) => el.classList.remove("is-lit"));
        };
      });
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
