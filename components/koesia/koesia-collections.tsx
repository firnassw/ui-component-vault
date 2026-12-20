// Collections finder — rebuild bersih (clean room) dari grid koleksi Koèsia; tanpa aset asli.
// Wordmark abu raksasa di belakang sofa cincin, kolom miniatur kiri-kanan, strip nama koleksi bawah.

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type KoesiaCollectionsProps = {
  brand?: string;
  collections?: string[];
  ctaLabel?: string;
};

const TONES = ["#37231B", "#725740", "#B6AD9E", "#5C3A2A", "#8A6B4F", "#32322E"];

function RingSofa({ tone }: { tone: string }) {
  const segments = Array.from({ length: 36 }, (_, i) => i * 10);
  return (
    <svg aria-hidden viewBox="0 0 640 420" className="w-full">
      <ellipse cx="320" cy="372" rx="240" ry="26" fill="#B8B3AB" opacity="0.45" />
      {segments.map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const x = 320 + Math.cos(rad) * 218;
        const y = 205 + Math.sin(rad) * 128;
        return (
          <rect key={deg} x={x - 24} y={y - 52} width="48" height="104" rx="24"
            fill={tone} opacity={0.82 + (i % 4) * 0.06} transform={`rotate(${deg + 90} ${x} ${y})`} />
        );
      })}
      <ellipse cx="320" cy="205" rx="150" ry="72" fill="#FAF5EB" />
    </svg>
  );
}

function MiniSofa({ tone }: { tone: string }) {
  return (
    <svg aria-hidden viewBox="0 0 96 48" className="w-16 md:w-20">
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={6 + i * 17} y={10 + (i % 2) * 3} width="16" height="30" rx="8" fill={tone} opacity={0.75 + i * 0.05} />
      ))}
    </svg>
  );
}

export default function KoesiaCollections({
  brand = "koèsia",
  collections = ["K_CODE", "K_NOW", "K_ERN", "K_ALIS", "K_LINE", "K_AIR", "K_BASE", "K_LUX"],
  ctaLabel = "Scopri tutte le collezioni",
}: KoesiaCollectionsProps) {
  const [active, setActive] = useState(5);
  const step = (dir: number) => setActive((a) => (a + dir + collections.length) % collections.length);
  return (
    <section className="relative overflow-hidden bg-[#FAF5EB] text-[#32322E]" style={{ fontFamily: "'Mundial', 'Saans', system-ui, sans-serif" }}>
      <div className="relative mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[#725740]">
          <span>Collezioni</span>
          <a href="#" className="underline underline-offset-4 transition hover:text-[#32322E]">{ctaLabel}</a>
        </div>
        <h2 className="pointer-events-none relative z-0 mt-2 text-center text-[18vw] font-medium lowercase leading-none tracking-tight text-[#B8B3AB] md:text-[180px]">{brand}</h2>
        <div className="relative z-10 -mt-[6vw] grid grid-cols-[auto_1fr_auto] items-center gap-2 md:-mt-16 md:gap-8">
          <div className="hidden flex-col gap-8 sm:flex">
            {TONES.slice(0, 4).map((tone) => <MiniSofa key={tone} tone={tone} />)}
          </div>
          <div className="mx-auto w-full max-w-[640px]"><RingSofa tone={TONES[active % TONES.length]} /></div>
          <div className="hidden flex-col gap-8 sm:flex">
            {[...TONES.slice(0, 4)].reverse().map((tone) => <MiniSofa key={tone} tone={tone} />)}
          </div>
        </div>
        <div className="relative z-10 mt-10 flex items-center justify-center gap-3">
          <button aria-label="Precedente" onClick={() => step(-1)} className="grid h-9 w-9 place-items-center rounded-full border border-[#B8B3AB] transition hover:bg-[#32322E] hover:text-[#FAF5EB]"><ChevronLeft className="h-4 w-4" /></button>
          <div className="flex max-w-full overflow-x-auto border border-[#32322E]">
            {collections.map((name, i) => (
              <button key={name} onClick={() => setActive(i)}
                className={`whitespace-nowrap border-r border-[#B8B3AB]/60 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] last:border-r-0 ${i === active ? "bg-[#32322E] text-[#FAF5EB]" : "transition hover:bg-[#B6AD9E]/30"}`}>
                {name}
              </button>
            ))}
          </div>
          <button aria-label="Successiva" onClick={() => step(1)} className="grid h-9 w-9 place-items-center rounded-full border border-[#B8B3AB] transition hover:bg-[#32322E] hover:text-[#FAF5EB]"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
    </section>
  );
}
