"use client";

// The SALT neon sign from the beach (assets/reference/neon-sign-*.webp/png): front-facing letters with a
// warm neon tube along each outline, standing on night sand that the light spills onto.
// It stays dark until it scrolls into view, then flickers on (see .neon-* in globals.css).
import { useEffect, useRef, useState } from "react";

const W = 1600;
const H = 620;
const CX = W / 2;
const BASELINE = 372; // letters stand on the sand here
const SAND_TOP = 330; // horizon: where the sand starts
const LETTERS = ["S", "A", "L", "T"] as const;

/** One copy of the word; each layer of the sign is the same text drawn differently. */
function Word({ className, ...rest }: React.SVGProps<SVGTextElement>) {
  return (
    <text
      x={CX}
      y={BASELINE}
      textAnchor="middle"
      fontSize="340"
      textLength="640"
      lengthAdjust="spacing"
      style={{ fontFamily: "var(--display-face)" }}
      className={className}
      {...rest}
    >
      {LETTERS.map((l) => (
        <tspan key={l} className={`neon-letter neon-letter-${l.toLowerCase()}`}>
          {l}
        </tspan>
      ))}
    </text>
  );
}

export function NeonSign({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(false);
  // phones: frame the scene tighter around the sign so all four letters fit
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // switch on the first time the sign is mostly on screen
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLit(true);
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`neon-sign ${lit ? "is-lit" : ""} relative overflow-hidden bg-ink ${className}`}>
      <svg
        viewBox={narrow ? `${CX - 430} 60 860 ${H - 60}` : `0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMax slice"
        className={narrow ? "block w-full h-auto" : "block w-full h-[clamp(340px,40vw,620px)]"}
        role="img"
        aria-label="The SALT neon sign glowing on the beach at night"
      >
        <defs>
          {/* sand: grainy noise, lit from the sign */}
          <filter id="neon-sand-lit" x="0" y={SAND_TOP} width={W} height={H - SAND_TOP} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse">
            <feTurbulence type="fractalNoise" baseFrequency="0.55 1.6" numOctaves="3" seed="7" result="grain" />
            <feTurbulence type="fractalNoise" baseFrequency="0.006 0.04" numOctaves="2" seed="3" result="dunes" />
            <feComposite in="grain" in2="dunes" operator="arithmetic" k2="0.45" k3="0.55" result="relief" />
            <feDiffuseLighting in="relief" surfaceScale="3.2" diffuseConstant="1.15" lightingColor="#ffcf8f" result="light">
              <fePointLight x={CX} y={BASELINE - 40} z="140" />
            </feDiffuseLighting>
            <feComposite in="light" in2="SourceGraphic" operator="arithmetic" k1="1" result="tinted" />
            <feComposite in="tinted" in2="SourceAlpha" operator="in" />
          </filter>
          {/* unlit sand: same grain, cool and dim */}
          <filter id="neon-sand-dark" x="0" y={SAND_TOP} width={W} height={H - SAND_TOP} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse">
            <feTurbulence type="fractalNoise" baseFrequency="0.55 1.6" numOctaves="3" seed="7" result="grain" />
            <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0.16  0 0 0 0 0.145  0 0 0 0 0.13  0 0 0 0.55 0" result="tone" />
            <feComposite in="tone" in2="SourceAlpha" operator="in" />
          </filter>

          {/* light falls off away from the sign */}
          <radialGradient id="neon-pool" cx={CX} cy={BASELINE + 8} r="760" gradientUnits="userSpaceOnUse" gradientTransform={`translate(${CX} ${BASELINE + 8}) scale(1 0.26) translate(${-CX} ${-(BASELINE + 8)})`}>
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.35" stopColor="#fff" stopOpacity="0.75" />
            <stop offset="0.75" stopColor="#fff" stopOpacity="0.18" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="neon-pool-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
            <rect x="0" y={SAND_TOP} width={W} height={H - SAND_TOP} fill="url(#neon-pool)" />
          </mask>
          {/* soft horizon: sand fades into the night at the back */}
          <linearGradient id="neon-horizon" x1="0" y1={SAND_TOP} x2="0" y2={SAND_TOP + 70} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#0a0a0a" />
            <stop offset="1" stopColor="#0a0a0a" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="neon-top-fade" x1="0" y1="0" x2="0" y2="170" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#0a0a0a" />
            <stop offset="1" stopColor="#0a0a0a" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="neon-warm-pool" cx={CX} cy={BASELINE + 6} r="560" gradientUnits="userSpaceOnUse" gradientTransform={`translate(${CX} ${BASELINE + 6}) scale(1 0.2) translate(${-CX} ${-(BASELINE + 6)})`}>
            <stop offset="0" stopColor="#ffb766" stopOpacity="0.55" />
            <stop offset="0.5" stopColor="#ff9a3d" stopOpacity="0.16" />
            <stop offset="1" stopColor="#ff9a3d" stopOpacity="0" />
          </radialGradient>

          <filter id="neon-air-blur" x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse">
            <feGaussianBlur stdDeviation="70" />
          </filter>
          <filter id="neon-halo" x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse">
            <feGaussianBlur stdDeviation="26" />
          </filter>
          <filter id="neon-glow" x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <filter id="neon-bloom" x="0" y="0" width={W} height={H} filterUnits="userSpaceOnUse">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
          <filter id="neon-reflect" x="0" y="0" width={W} height={2 * H} filterUnits="userSpaceOnUse">
            <feGaussianBlur stdDeviation="16 9" />
          </filter>
          <clipPath id="neon-sand-clip">
            <rect x="0" y={BASELINE + 14} width={W} height={H} />
          </clipPath>
        </defs>

        {/* night */}
        <rect width={W} height={H} fill="#0a0a0a" />

        {/* sand: dark base, then the warmly lit layer that switches on with the sign */}
        <rect x="0" y={SAND_TOP} width={W} height={H - SAND_TOP} fill="#2b2620" />
        <rect x="0" y={SAND_TOP} width={W} height={H - SAND_TOP} fill="#fff" filter="url(#neon-sand-dark)" />
        <g className="neon-light">
          <ellipse cx={CX} cy={BASELINE - 80} rx="500" ry="150" fill="#ffad55" opacity="0.13" filter="url(#neon-air-blur)" />
          <g mask="url(#neon-pool-mask)">
            <rect x="0" y={SAND_TOP} width={W} height={H - SAND_TOP} fill="#c9a77a" filter="url(#neon-sand-lit)" />
          </g>
          <rect x="0" y={SAND_TOP} width={W} height={H - SAND_TOP} fill="url(#neon-warm-pool)" />
          {/* soft, blurred reflection on the sand */}
          <g clipPath="url(#neon-sand-clip)" opacity="0.16">
            <g transform={`translate(0 ${2 * (BASELINE + 14)}) scale(1 -1)`}>
              <Word fill="none" stroke="#ffbf73" strokeWidth="10" filter="url(#neon-reflect)" />
            </g>
          </g>
        </g>
        <rect x="0" y={SAND_TOP} width={W} height="70" fill="url(#neon-horizon)" />
        {/* fade the warm haze out before the top edge, so it never shows a hard line */}
        <rect x="0" y="0" width={W} height="170" fill="url(#neon-top-fade)" />

        {/* contact shadow + base the letters stand on */}
        <ellipse cx={CX} cy={BASELINE + 16} rx="360" ry="10" fill="#000" opacity="0.6" />
        <rect x={CX - 335} y={BASELINE + 2} width="670" height="14" rx="2" fill="#151412" />
        <rect x={CX - 335} y={BASELINE + 2} width="670" height="2" fill="#3a352e" />

        {/* letter bodies: dark painted metal */}
        <Word fill="#141311" stroke="#2c2924" strokeWidth="3" strokeLinejoin="round" />

        {/* unlit glass tube, visible before the sign comes on */}
        <Word fill="none" stroke="#5c564c" strokeWidth="4" strokeLinejoin="round" />

        {/* the light */}
        <g className="neon-tubes">
          <Word fill="none" stroke="#ff9f45" strokeWidth="22" strokeLinejoin="round" filter="url(#neon-halo)" opacity="0.7" />
          <Word fill="none" stroke="#ffc37a" strokeWidth="11" strokeLinejoin="round" filter="url(#neon-glow)" />
          <Word fill="none" stroke="#ffe7bf" strokeWidth="6" strokeLinejoin="round" filter="url(#neon-bloom)" />
          <Word fill="none" stroke="#fffaf0" strokeWidth="3" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}
