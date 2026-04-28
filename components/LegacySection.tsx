"use client";

import { useEffect, useRef, useState } from "react";
import { Word } from "./WordReveal";

const HEADLINE = ["ISN'T JUST", "A SHOE."];
const BODY =
  "One8 isn't just a sneaker. It's a Virat Kohli original — built on a decade of cricket greatness, engineered for the field and the everyday.";

const PIN_SCREENS = 1.5;

export default function LegacySection() {
  const outerRef = useRef<HTMLElement | null>(null);
  const [revealedCount, setRevealedCount] = useState(0);
  const [progress, setProgress] = useState(0);

  const headlineWords = HEADLINE.flatMap((line) => line.split(" "));
  const bodyWords = BODY.split(" ");
  const total = headlineWords.length + bodyWords.length;

  useEffect(() => {
    const update = () => {
      const el = outerRef.current;
      if (!el) return;
      const vh = window.innerHeight;
      const stickyRange = PIN_SCREENS * vh;
      const sectionTop = el.getBoundingClientRect().top + window.scrollY;
      const p = Math.max(0, Math.min(1, (window.scrollY - sectionTop) / stickyRange));
      setProgress(p);
      setRevealedCount(Math.round(p * (total + 4)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [total]);

  // Glow fades in during the first 40% of scroll, then stays at full intensity
  const glowOpacity = Math.min(1, progress / 0.4);

  let idx = 0;

  return (
    <section
      ref={outerRef}
      style={{ height: `${(1 + PIN_SCREENS) * 100}vh` }}
      className="relative"
    >
      <div className="sticky top-0 flex h-screen w-full items-center">

        {/* ── Bottom-left light glow — fades in on scroll ── */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 z-0"
          style={{
            width: "55vw",
            height: "75vh",
            opacity: glowOpacity,
            background:
              "radial-gradient(ellipse at 0% 100%, rgba(0,200,220,0.18) 0%, rgba(0,150,180,0.08) 35%, transparent 70%)",
            transition: "opacity 0.1s linear",
          }}
        />
        <div className="grid w-full grid-cols-1 gap-10 px-6 py-24 text-[#dde1d2] md:grid-cols-[1fr_minmax(0,1.4fr)_1fr] md:gap-12 md:px-12">

          {/* Left — headline */}
          <div className="relative z-10 text-[clamp(2rem,4vw,3.25rem)] font-extrabold uppercase leading-[1.05] tracking-tight">
            {HEADLINE.map((line, li) => (
              <div key={li} className="flex flex-wrap gap-x-[0.22em]">
                {line.split(" ").map((w) => {
                  const i = idx++;
                  return <Word key={i} revealed={revealedCount > i}>{w}</Word>;
                })}
              </div>
            ))}
          </div>

          {/* Middle — shoe canvas */}
          <div aria-hidden className="h-[60vh] md:h-auto" />

          {/* Right — body */}
          <div className="relative z-10 max-w-sm text-lg font-medium leading-relaxed text-white md:text-xl">
            <p className="flex flex-wrap gap-x-[0.28em] gap-y-[0.1em]">
              {bodyWords.map((w) => {
                const i = idx++;
                return <Word key={i} revealed={revealedCount > i}>{w}</Word>;
              })}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
