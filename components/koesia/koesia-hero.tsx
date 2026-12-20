// Hero — rebuild bersih (clean room) dari hero Koèsia; teks placeholder, tanpa aset asli.
// Gading polos, sofa cincin bersegmen cokelat di tengah, headline lowercase raksasa kiri bawah.

import { ArrowDown, ArrowUpRight } from "lucide-react";

export type KoesiaHeroProps = {
  headline?: string;
  kicker?: string;
  ctaLabel?: string;
  scrollLabel?: string;
};

function RingSofa() {
  const segments = Array.from({ length: 36 }, (_, i) => i * 10);
  const tones = ["#37231B", "#4A2E22", "#5C3A2A", "#725740"];
  return (
    <svg aria-hidden viewBox="0 0 640 420" className="w-full max-w-[680px]">
      <ellipse cx="320" cy="372" rx="240" ry="26" fill="#B8B3AB" opacity="0.45" />
      {segments.map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const x = 320 + Math.cos(rad) * 218;
        const y = 205 + Math.sin(rad) * 128;
        return (
          <rect key={deg} x={x - 24} y={y - 52} width="48" height="104" rx="24"
            fill={tones[i % tones.length]} transform={`rotate(${deg + 90} ${x} ${y})`} />
        );
      })}
      <ellipse cx="320" cy="205" rx="150" ry="72" fill="#FAF5EB" />
      <ellipse cx="320" cy="205" rx="150" ry="72" fill="none" stroke="#B8B3AB" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

export default function KoesiaHero({
  headline = "la forma è il punto d'inizio",
  kicker = "Koèsia — Design",
  ctaLabel = "Raccontaci la tua idea",
  scrollLabel = "Scopri le collezioni",
}: KoesiaHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#FAF5EB] text-[#32322E]" style={{ fontFamily: "'Mundial', 'Saans', system-ui, sans-serif" }}>
      <div className="relative mx-auto flex min-h-[620px] max-w-[1440px] flex-col px-5 pb-10 pt-8 md:min-h-[calc(100svh-72px)] md:px-10">
        <div className="flex items-start justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[#725740]">
          <span>{kicker}</span>
          <span className="hidden sm:block">Stampa 3D · Artigianalità</span>
        </div>
        <div className="pointer-events-none absolute left-1/2 top-[44%] w-[min(88vw,680px)] -translate-x-1/2 -translate-y-1/2">
          <RingSofa />
        </div>
        <div className="relative z-10 mt-auto flex flex-wrap items-end justify-between gap-8">
          <h1 className="max-w-[760px] text-[13vw] font-medium lowercase leading-[0.95] tracking-tight sm:text-7xl md:text-[96px]">{headline}</h1>
          <div className="flex flex-col items-start gap-5 pb-2">
            <a href="#" className="inline-flex items-center gap-2 rounded-full bg-[#32322E] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FAF5EB] transition hover:bg-[#725740]">
              {ctaLabel}<ArrowUpRight className="h-4 w-4" />
            </a>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#725740]">
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />{scrollLabel}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
