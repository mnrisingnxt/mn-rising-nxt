"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type Panel = {
  id: string;
  bg: "dark" | "orange" | "light";
  content: React.ReactNode;
};

const panels: Panel[] = [
  {
    id: "p1",
    bg: "dark",
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center px-8">
        <h1 className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl tracking-tighter text-cream leading-none mb-8">
          There is a window.
        </h1>
        <p className="font-mono text-xs tracking-widest text-stone-600 uppercase animate-pulse">
          Read on slowly.
        </p>
      </div>
    ),
  },
  {
    id: "p2",
    bg: "dark",
    content: (
      <div className="flex flex-col items-center justify-center h-full px-8">
        <div className="max-w-2xl w-full">
          <p className="font-mono text-xs tracking-widest uppercase text-stone-600 mb-8">
            The window
          </p>
          <div className="flex items-center gap-0 mb-6 w-full">
            {["Sophomore year", "College", "Career"].map((label, i) => (
              <div key={label} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full bg-orange mb-3" />
                  <p className="font-display font-extrabold text-sm text-cream tracking-tight text-center leading-tight">
                    {label}
                  </p>
                </div>
                {i < 2 && (
                  <div className="flex-1 h-0.5 bg-orange mx-3" />
                )}
              </div>
            ))}
          </div>
          <p className="text-stone-600 text-lg leading-relaxed mt-8">
            Between these three moments, your professional trajectory gets quietly decided —
            by who you meet, who vouches for you, and what rooms you&apos;re in.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "p3",
    bg: "orange",
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center px-8">
        <p className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-tighter text-ink leading-tight max-w-3xl">
          Your professional future gets quietly decided in this window.
        </p>
      </div>
    ),
  },
  {
    id: "p4",
    bg: "light",
    content: (
      <div className="flex flex-col items-center justify-center h-full px-8">
        <div className="max-w-2xl w-full">
          <h2 className="font-display font-extrabold text-5xl md:text-6xl tracking-tighter text-ink mb-6 leading-none">
            Most students don&apos;t even know it&apos;s open.
          </h2>
          <p className="font-mono text-xs tracking-widest uppercase text-stone-600">
            PISA 2022 — 2 in 5 fifteen-year-olds had no clear career plan.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "p5",
    bg: "dark",
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-widest uppercase text-stone-600 mb-6">
            Chetty, Nature 2022 · 72.2 million Americans
          </p>
          <p className="font-display font-extrabold text-6xl md:text-8xl tracking-tighter text-orange mb-6 leading-none">
            #1
          </p>
          <p className="font-display font-extrabold text-2xl md:text-3xl tracking-tight text-cream mb-6">
            Predictor of upward mobility = cross-class friendships.
          </p>
          <p className="text-stone-600 text-lg">
            Bigger than school quality. Bigger than family structure.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "p6",
    bg: "dark",
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center px-8">
        <p className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-tighter text-cream leading-tight max-w-3xl">
          We exist to put you in the room{" "}
          <span className="text-orange">before it closes.</span>
        </p>
      </div>
    ),
  },
  {
    id: "p7",
    bg: "orange",
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center px-8">
        <p className="font-display font-extrabold text-5xl sm:text-7xl md:text-[clamp(64px,10vw,120px)] tracking-tighter text-ink leading-none">
          If you&apos;re on time,
          <br />
          you&apos;re late.
        </p>
      </div>
    ),
  },
  {
    id: "p8",
    bg: "dark",
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center px-8">
        <p className="font-display font-extrabold text-3xl md:text-4xl tracking-tight text-cream mb-10">
          Start before they tell you to.
        </p>
        <Link
          href="/signup"
          className="inline-flex items-center justify-center rounded-pill bg-orange text-cream font-display font-extrabold text-base tracking-tight px-10 py-5 hover:bg-orange-dark transition-colors duration-150 mb-6"
        >
          Sign up — it&apos;s free
        </Link>
        <Link
          href="#case"
          className="font-mono text-xs tracking-widest uppercase text-stone-600 hover:text-cream transition-colors duration-150"
        >
          Or read the full case ↓
        </Link>
      </div>
    ),
  },
];

const bgClass = {
  dark: "bg-ink",
  orange: "bg-orange",
  light: "bg-cream",
};

export default function ManifestoPanels() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePanel, setActivePanel] = useState(0);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = panelRefs.current.indexOf(
              entry.target as HTMLDivElement
            );
            if (idx !== -1) setActivePanel(idx);
          }
        });
      },
      { root: containerRef.current, threshold: 0.6 }
    );
    panelRefs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-screen overflow-y-scroll snap-container relative"
      style={{ scrollSnapType: "y mandatory" }}
      aria-label="Manifesto — scroll to read"
    >
      {panels.map((panel, i) => (
        <div
          key={panel.id}
          ref={(el) => { panelRefs.current[i] = el; }}
          className={`snap-panel h-screen flex flex-col ${bgClass[panel.bg]} transition-colors duration-300`}
          style={{ scrollSnapAlign: "start" }}
        >
          {/* Nav offset */}
          <div className="pt-20 flex-1 flex flex-col">{panel.content}</div>
        </div>
      ))}

      {/* Scroll progress dots */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-40">
        {panels.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              panelRefs.current[i]?.scrollIntoView({ behavior: "smooth" });
            }}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
              activePanel === i ? "bg-orange scale-150" : "bg-stone-600"
            }`}
            aria-label={`Go to panel ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
