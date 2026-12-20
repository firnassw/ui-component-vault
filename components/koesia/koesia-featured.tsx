// Featured — rebuild bersih (clean room) dari collezioni in evidenza Koèsia; teks placeholder.
// Quattro righe numerate 01–04 con nome collezione, tagline inglese e visual segmentato.

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export type KoesiaFeaturedProps = {
  items?: { name: string; tagline: string }[];
  ctaLabel?: string;
};

const TONES = ["#37231B", "#725740", "#B6AD9E", "#32322E"];

export default function KoesiaFeatured({
  items = [
    { name: "K_UP", tagline: "Additive structure, additive materials." },
    { name: "K_ALIS", tagline: "Retro form, additive soul." },
    { name: "K_DOT", tagline: "Raw matter, balanced form." },
    { name: "K_CODE", tagline: "Designed by algorithm, shaped by comfort." },
  ],
  ctaLabel = "Scopri tutte le collezioni",
}: KoesiaFeaturedProps) {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-[#FAF5EB] text-[#32322E]" style={{ fontFamily: "'Mundial', 'Saans', system-ui, sans-serif" }}>
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-24">
        <div className="flex items-end justify-between gap-6">
          <h2 className="text-4xl font-medium lowercase tracking-tight md:text-6xl">collezioni</h2>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#725740]">01 — 0{items.length}</span>
        </div>
        <div className="mt-12 border-t border-[#32322E]">
          {items.map((item, i) => (
            <button key={item.name} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}
              className={`grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-[#B8B3AB]/60 py-6 text-left transition md:grid-cols-[80px_1fr_auto_auto] md:gap-10 md:py-8 ${i === active ? "" : "opacity-55 hover:opacity-90"}`}>
              <span className="font-mono text-[11px] tracking-[0.22em] text-[#725740]">0{i + 1}</span>
              <span>
                <span className="block text-3xl font-medium tracking-tight md:text-6xl">{item.name}</span>
                <span className="mt-1 block text-sm text-[#32322E]/70 md:text-base">{item.tagline}</span>
              </span>
              <svg aria-hidden viewBox="0 0 160 56" className="hidden w-36 md:block">
                {[0, 1, 2, 3, 4, 5].map((s) => (
                  <rect key={s} x={4 + s * 26} y={8 + (s % 2) * 4} width="24" height="42" rx="12" fill={TONES[i]} opacity={0.7 + s * 0.05} />
                ))}
              </svg>
              <ArrowUpRight className={`h-6 w-6 transition ${i === active ? "text-[#725740]" : "text-[#B8B3AB]"}`} />
            </button>
          ))}
        </div>
        <a href="#" className="mt-10 inline-flex items-center gap-2 rounded-full border border-[#32322E] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] transition hover:bg-[#32322E] hover:text-[#FAF5EB]">
          {ctaLabel}<ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
