"use client";

import { useEffect, useRef, useState } from "react";

type StatCardProps = {
  stat: string;
  description: string;
  source?: string;
  dark?: boolean;
};

export default function StatCard({ stat, description, source, dark = false }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`rounded-2xl p-8 border transition-all duration-400 ${
        dark
          ? "bg-stone-800 border-stone-800"
          : "bg-cream border-stone-100 shadow-sm"
      } ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
    >
      <p
        className={`font-display font-extrabold text-5xl md:text-6xl tracking-tighter mb-3 ${
          dark ? "text-orange" : "text-orange"
        }`}
      >
        {stat}
      </p>
      <p className={`text-base leading-relaxed ${dark ? "text-cream" : "text-ink"}`}>
        {description}
      </p>
      {source && (
        <p className="mt-3 font-mono text-xs text-stone-600 uppercase tracking-wide">
          {source}
        </p>
      )}
    </div>
  );
}
