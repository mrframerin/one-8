"use client";

import { useEffect, useState } from "react";
import { SplitWords, Word } from "./WordReveal";

function One8Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 104 95" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-label="One8">
      <path d="M80.3636 68.3437C82.5975 69.2082 84.057 71.3247 84.057 73.8288C84.057 77.4657 81.0189 79.9996 76.7893 79.9996C72.5299 79.9996 69.4619 77.4657 69.4619 73.8586C69.4619 71.3247 70.9214 69.2082 73.1852 68.3437C71.9937 67.5984 71.2193 66.3761 71.2193 64.7366C71.2193 61.994 73.4532 59.9072 76.7893 59.9072C80.0955 59.9072 82.3592 61.994 82.3592 64.7366C82.3592 66.3761 81.555 67.5984 80.3636 68.3437ZM76.7893 62.3219C75.1808 62.3219 73.9298 63.5143 73.9298 64.975C73.9298 66.406 75.1808 67.509 76.7893 67.509C78.3977 67.509 79.6189 66.4358 79.6189 64.975C79.6189 63.5143 78.3977 62.3219 76.7893 62.3219ZM76.7893 77.5552C79.47 77.5552 81.3167 75.8261 81.3167 73.65C81.3167 71.3247 79.2317 69.6851 76.7893 69.6851C74.2872 69.6851 72.2022 71.3545 72.2022 73.6201C72.2022 75.8261 74.1979 77.5552 76.7893 77.5552Z"/>
      <path d="M67.2802 72.6371C67.2802 73.0246 67.2504 73.4122 67.2206 73.7997H55.9019C56.2891 76.274 58.0763 77.5559 60.4592 77.5559C62.157 77.5559 63.7058 76.7808 64.5101 75.3797L66.744 76.274C65.5526 78.6887 63.0506 80.0003 60.3698 80.0003C56.4083 80.0003 53.2212 77.0491 53.2212 72.6371C53.2212 68.2251 56.4083 65.3633 60.3698 65.3633C64.3314 65.3633 67.2802 68.2251 67.2802 72.6371ZM55.9317 71.5639H64.6888C64.3611 69.1791 62.6633 67.8078 60.3698 67.8078C58.0167 67.8078 56.3487 69.0598 55.9317 71.5639Z"/>
      <path d="M44.8083 65.3633C48.2635 65.3633 50.4378 67.6885 50.4081 71.5937V79.6426H47.8167V71.7428C47.8167 69.4175 46.387 67.927 44.4509 67.927C42.5148 67.927 40.1915 69.0896 40.1915 72.1005V79.6426H37.6001V65.721H40.1915V67.8376C41.0255 66.1384 43.2892 65.3633 44.8083 65.3633Z"/>
      <path d="M27.2106 80.0003C23.2491 80.0003 19.9429 77.0789 19.9429 72.6669C19.9429 68.2549 23.2491 65.3633 27.2106 65.3633C31.1722 65.3633 34.5082 68.2549 34.5082 72.6669C34.5082 77.0789 31.1722 80.0003 27.2106 80.0003ZM27.2106 77.5559C29.7722 77.5559 31.9168 75.5585 31.9168 72.6669C31.9168 69.8051 29.7722 67.8078 27.2106 67.8078C24.6788 67.8078 22.564 69.8051 22.564 72.6669C22.564 75.5585 24.6788 77.5559 27.2106 77.5559Z"/>
      <path d="M96 34.0222L82.8373 33.643C81.9533 26.9928 76.265 21.8616 69.3775 21.8616C65.2384 21.8616 61.5349 23.7161 59.0416 26.6373C55.75 19.7556 48.7239 15 40.5879 15C30.5272 15 22.1633 22.2719 20.461 31.8469L8 31.4876V39.4962L20.4774 39.1425C22.2144 48.6773 30.5563 55.9055 40.5879 55.9055C48.7239 55.9055 55.7482 51.1499 59.0397 44.2664C61.5312 47.1876 65.2347 49.042 69.3756 49.042C76.2249 49.042 81.8877 43.9692 82.8227 37.3756L96 37.0018V34.0222ZM69.8714 26.3145C74.2547 26.3145 77.9163 29.4053 78.8002 33.5281L61.0683 33.0175C62.1345 29.1536 65.6703 26.3163 69.8714 26.3163V26.3145ZM41.1401 20.7038C48.3977 20.7038 54.425 25.9517 55.6516 32.8607L26.8018 32.0292C28.3455 25.5341 34.1778 20.7038 41.1401 20.7038ZM41.1401 50.2017C34.207 50.2017 28.3966 45.4134 26.8219 38.962L55.6333 38.1451C54.3666 45.0031 48.363 50.1999 41.1401 50.1999V50.2017ZM69.8714 44.591C65.7086 44.591 62.1983 41.8029 61.0974 37.9919L78.7747 37.4905C77.8489 41.5549 74.2164 44.591 69.8714 44.591Z"/>
    </svg>
  );
}

const T = { nav: 0, eyebrow: 80, title: 220, tagline: 480, card: 620, chrome: 860 };

export default function HeroSection() {
  const [ready, setReady] = useState(false);
  const [exited, setExited] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setReady(true), 80);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setExited(window.scrollY > window.innerHeight * 0.35);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visible = ready && !exited;

  return (
    <section className="relative h-screen w-full overflow-hidden text-white">

      {/* ── Radial spotlight behind the shoe ── */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 55% 60% at 50% 58%, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.012) 45%, transparent 70%)",
        }}
      />

      {/* ── Subtle cyan accent glow — bottom-center ── */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 z-[1] h-64 w-96 -translate-x-1/2"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(0,255,255,0.07) 0%, transparent 70%)",
        }}
      />

      {/* ── Corner registration marks ── */}
      {[
        "top-4 left-4",
        "top-4 right-4 rotate-90",
        "bottom-4 left-4 -rotate-90",
        "bottom-4 right-4 rotate-180",
      ].map((pos, i) => (
        <svg
          key={i}
          className={`pointer-events-none absolute z-[2] ${pos}`}
          width="18" height="18" viewBox="0 0 18 18" fill="none"
        >
          <path d="M0 8V0h8" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
        </svg>
      ))}

      {/* ── Top bar ── */}
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between border-b border-white/[0.07] px-8 py-5 md:px-12">
        <div className="flex items-center gap-3">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#00FFFF]" />
          <SplitWords
            text="Made for the field. Built for everyday."
            revealed={visible}
            startDelay={T.eyebrow}
            stagger={38}
            className="text-[0.6rem] font-bold uppercase tracking-[0.28em] text-white/80"
          />
        </div>

        <nav className="hidden items-center gap-10 md:flex">
          {["Intro", "Features", "Product", "Contact"].map((item, i) => (
            <a key={item} href="#"
              className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-white/70 transition-colors hover:text-white">
              <Word revealed={visible} delay={T.nav + i * 55}>{item}</Word>
            </a>
          ))}
        </nav>
      </header>

      {/* ── Right-edge vertical model tag ── */}
      <div className="pointer-events-none absolute right-0 top-1/2 z-20 hidden -translate-y-1/2 md:block">
        <div className="flex flex-col items-center gap-4 border-l border-white/10 bg-white/[0.03] px-3 py-7 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00FFFF]" />
          <p className="text-[0.6rem] font-bold uppercase tracking-[0.4em] text-white/50"
             style={{ writingMode: "vertical-rl" }}>
            One8 — Nike TC 7900
          </p>
        </div>
      </div>

      {/* ── ONE8 wordmark ── */}
      <div className="pointer-events-none absolute left-8 top-[14%] z-[3] md:left-12">
        {/* ghost outline echo behind the main title */}
        <h1
          aria-hidden
          className="absolute select-none text-[clamp(4rem,13vw,15rem)] font-black uppercase leading-[0.85] tracking-[-0.04em]"
          style={{
            WebkitTextStroke: "1px rgba(255,255,255,0.06)",
            color: "transparent",
            transform: "translate(3px, 3px)",
          }}
        >
          ONE8
        </h1>
        <h1 className="relative text-[clamp(4rem,13vw,15rem)] font-black uppercase leading-[0.85] tracking-[-0.04em] text-white">
          <Word revealed={visible} delay={T.title}>ONE8</Word>
        </h1>
      </div>

      {/* ── Right tagline ── */}
      <div className="absolute right-8 top-1/2 z-20 hidden w-[26rem] -translate-y-1/2 md:block">
        <div className="mb-4 flex items-center gap-3">
          <span className="block h-px w-6 bg-[#00FFFF]/60" />
          <span className="text-[0.55rem] font-bold uppercase tracking-[0.3em] text-[#00FFFF]/70">
            TC 7900
          </span>
        </div>
        <SplitWords
          text="Designed to perform, engineered for legacy. One8 is Virat Kohli's vision realized in every step — from the pitch to the everyday."
          revealed={visible}
          startDelay={T.tagline}
          stagger={32}
          className="text-[28px] font-medium leading-9 text-white/90"
        />
      </div>

      {/* ── Bottom-left glass card — spec: 267×309px, 18px padding, #FFEDD7 ── */}
      <div
        className="absolute z-20 hidden flex-col justify-between md:flex"
        style={{
          left: "45px",
          bottom: "24px",
          width: "267.3px",
          height: "309.54px",
          padding: "18px",
          gap: "12px",
          background: "rgba(255, 237, 215, 0.05)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 237, 215, 0.12)",
          boxShadow: "inset 0 1px 0 rgba(255,237,215,0.1), 0 8px 32px rgba(0,0,0,0.5)",
        }}
      >
        {/* Heading lines — 21px / 500 / uppercase / #FFEDD7 */}
        <div className="flex flex-grow flex-col justify-start gap-0">
          {["Designed by One8,", "the legacy of", "a generation."].map((line, i) => (
            <div
              key={i}
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 500,
                fontSize: "21px",
                lineHeight: "26px",
                textTransform: "uppercase",
                color: "#FFEDD7",
              }}
            >
              <SplitWords text={line} revealed={visible} startDelay={T.card + i * 110} stagger={48} />
            </div>
          ))}
        </div>

        {/* Gradient divider — fades #FFEDD7 → transparent */}
        <div
          style={{
            width: "112.87px",
            height: "1px",
            background: "linear-gradient(90deg, #FFEDD7 0%, rgba(255,237,215,0) 100%)",
            flexShrink: 0,
          }}
        />

        {/* Bottom tagline — 15px / 400 / right-aligned / #FFEDD7 */}
        <div className="flex flex-col items-end">
          {["The world's most considered", "cricket-born sneaker."].map((line, i) => (
            <div
              key={i}
              style={{
                fontFamily: "Inter, sans-serif",
                fontWeight: 400,
                fontSize: "15px",
                lineHeight: "24px",
                textAlign: "right",
                color: "#FFEDD7",
              }}
            >
              <SplitWords
                text={line}
                revealed={visible}
                startDelay={T.card + 380 + i * 80}
                stagger={36}
                className="justify-end"
              />
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom-center scroll cue ── */}
      <div className="pointer-events-none absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 text-[0.6rem] font-bold uppercase tracking-[0.3em] text-white/40">
        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/20">
          <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <Word revealed={visible} delay={T.chrome}>Scroll</Word>
        <Word revealed={visible} delay={T.chrome + 55}>to</Word>
        <Word revealed={visible} delay={T.chrome + 110}>continue</Word>
      </div>

      {/* ── Bottom-right brand chip ── */}
      <div className="absolute bottom-7 right-8 z-20 flex items-center gap-3"
           style={{
             background: "rgba(255,255,255,0.05)",
             backdropFilter: "blur(12px)",
             border: "1px solid rgba(255,255,255,0.1)",
             padding: "10px 16px",
           }}>
        <One8Logo className="h-5 w-auto text-[#00FFFF]" />
        <span className="hidden text-[0.6rem] font-bold uppercase tracking-[0.25em] text-white/60 sm:inline">
          Play
        </span>
      </div>

    </section>
  );
}
