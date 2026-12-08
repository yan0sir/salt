"use client";

// "HAPPY SALTING" riding a wave, like the official slogan artwork.
// Movement follows React Bits' ScrollVelocity: it drifts on its own, speeds up with scroll speed,
// flips direction with scroll direction, and can be grabbed and flung. Here the text runs along an
// SVG wave (textPath) instead of a straight line, and the wave swells while you scroll fast.
import { useEffect, useId, useRef, useState } from "react";
import {
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

const VB_W = 1600;
const VB_H = 300;
const MID = 165; // wave centre line
const HALF = 640; // half a wavelength, in viewBox units
const AMP = 58; // resting wave height
const AMP_SURGE = 30; // extra height at full scroll speed
const PHRASE = "HAPPY SALTING • ";
const COPIES = 8;

/** Sine-like wave from off-screen left to off-screen right. */
function wavePath(amp: number) {
  let x = -HALF;
  let d = `M${x} ${MID}`;
  for (let i = 0; i < 6; i++) {
    const s = i % 2 === 0 ? 1 : -1; // first dip down, like "HAPPY" in the artwork
    const c = (MID + s * amp * 1.33).toFixed(1);
    d += `C${x + HALF / 3} ${c} ${x + (2 * HALF) / 3} ${c} ${x + HALF} ${MID}`;
    x += HALF;
  }
  return d;
}

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

export function SloganBand({
  tone = "light",
  reverse = false,
  className = "",
  velocity = 90,
}: {
  tone?: "light" | "dark";
  reverse?: boolean;
  className?: string;
  /** base drift in viewBox units per second */
  velocity?: number;
}) {
  const id = `wave${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const textPathRef = useRef<SVGTextPathElement>(null);
  const measureRef = useRef<SVGTextElement>(null);
  const [unit, setUnit] = useState(0); // length of one phrase, in viewBox units

  // measure one phrase once the slogan font has loaded
  useEffect(() => {
    let alive = true;
    const measure = () => alive && measureRef.current && setUnit(measureRef.current.getComputedTextLength());
    measure();
    document.fonts?.ready.then(measure);
    return () => {
      alive = false;
    };
  }, []);

  // --- velocity logic, as in ScrollVelocity ---
  const baseVelocity = reverse ? -velocity : velocity;
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], { clamp: false });
  const reduceMotion = useReducedMotion();

  const directionFactor = useRef(1);
  const amp = useRef(AMP);
  const fling = useRef(0);
  const drag = useRef({ active: false, pointerId: -1, lastX: 0, lastTime: 0, velocity: 0 });

  // viewBox units per screen pixel (the SVG uses "slice", so the larger scale wins)
  const unitsPerPx = () => {
    const el = svgRef.current;
    if (!el) return 1;
    return 1 / Math.max(el.clientWidth / VB_W, el.clientHeight / VB_H);
  };

  useAnimationFrame((_t, delta) => {
    if (reduceMotion || !unit) return;
    const grab = drag.current;
    const seconds = Math.min(delta, 64) / 1000;

    let moveBy = directionFactor.current * baseVelocity * seconds;
    if (velocityFactor.get() < 0) directionFactor.current = -1;
    else if (velocityFactor.get() > 0) directionFactor.current = 1;
    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    let travel = grab.active ? 0 : moveBy;

    if (!grab.active && fling.current !== 0) {
      travel += fling.current * seconds;
      fling.current *= Math.exp(-delta / 420);
      if (Math.abs(fling.current) < 4) fling.current = 0;
    }
    baseX.set(baseX.get() + travel);

    // the wave swells with scroll or throw speed, then settles
    const surge = Math.max(
      Math.tanh(Math.abs(smoothVelocity.get()) / 1600),
      Math.tanh(Math.abs(grab.active ? grab.velocity : fling.current) / 2000),
    );
    amp.current += (AMP + AMP_SURGE * surge - amp.current) * (1 - Math.exp(-delta / 160));

    pathRef.current?.setAttribute("d", wavePath(amp.current));
    textPathRef.current?.setAttribute("startOffset", String(wrap(-unit, 0, baseX.get()) - unit));
  });

  // --- drag to scrub, release to fling (screen px → viewBox units) ---
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    Object.assign(drag.current, { active: true, pointerId: e.pointerId, lastX: e.clientX, lastTime: e.timeStamp, velocity: 0 });
    fling.current = 0;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    e.currentTarget.style.cursor = "grabbing";
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const g = drag.current;
    if (!g.active || e.pointerId !== g.pointerId) return;
    const dx = (e.clientX - g.lastX) * unitsPerPx();
    const dt = Math.max(e.timeStamp - g.lastTime, 1);
    g.lastX = e.clientX;
    g.lastTime = e.timeStamp;
    baseX.set(baseX.get() + dx);
    g.velocity += ((dx / dt) * 1000 - g.velocity) * (1 - Math.exp(-dt / 50));
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const g = drag.current;
    if (!g.active || e.pointerId !== g.pointerId) return;
    g.active = false;
    fling.current = e.timeStamp - g.lastTime > 90 ? 0 : Math.max(-5000, Math.min(5000, g.velocity));
    g.velocity = 0;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    e.currentTarget.style.cursor = "grab";
  };

  const colors = tone === "dark" ? "bg-ink text-salt" : "bg-paper text-ink";
  const textStyle = { fontFamily: "var(--slogan-face)", fontWeight: 800, letterSpacing: "4px" };

  return (
    <div
      className={`overflow-hidden select-none ${colors} ${className}`}
      style={{ cursor: "grab", touchAction: "pan-y" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        preserveAspectRatio="xMidYMid slice"
        className="block w-full h-[clamp(150px,20vw,320px)]"
        role="img"
        aria-label="Happy salting"
      >
        <defs>
          <path ref={pathRef} id={id} d={wavePath(AMP)} />
        </defs>
        {/* invisible copy used to measure one phrase */}
        <text ref={measureRef} fontSize="96" style={textStyle} visibility="hidden" aria-hidden="true">
          {PHRASE}
        </text>
        <text fill="currentColor" fontSize="96" style={textStyle} aria-hidden="true">
          <textPath ref={textPathRef} href={`#${id}`} startOffset="-400">
            {PHRASE.repeat(COPIES)}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
