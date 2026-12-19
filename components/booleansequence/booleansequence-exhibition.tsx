// Exhibition — rebuild bersih (clean room) dari section booleanSequence; teks placeholder, tanpa aset asli.
// Perkiraan: panel video dan galeri diganti monitor div berbingkai, bukan media situs asli.

import { ArrowUpRight } from "lucide-react";

export type BooleanSequenceExhibitionProps = { label?: string; headline?: string; intro?: string; statementBefore?: string; statementAccent?: string; statementAfter?: string; meta?: [string, string][]; galleryLabels?: string[]; metaSecondary?: [string, string][] };

const DEFAULT_META: [string, string][] = [["VENUE", "PLACEHOLDER HALL"], ["CITY", "PLACEHOLDER CITY"], ["YEAR", "2026"], ["FORMAT", "THREE MONITORS"], ["SIGNS", "+ / −"], ["RUNTIME", "LOOP"], ["EDITION", "01 / 01"], ["STATUS", "ON VIEW"], ["ENTRY", "FREE"]];
const DEFAULT_META_SECONDARY: [string, string][] = [["CURATOR", "PLACEHOLDER"], ["DESIGN", "PLACEHOLDER"], ["CODE", "PLACEHOLDER"], ["SOUND", "SILENT"], ["PRINT", "A2 POSTER"], ["ARCHIVE", "OPEN"], ["TOUR", "WEEKLY"], ["CLOSING", "PLACEHOLDER DATE"]];

const rand = (seed: number, i: number) => { const x = Math.sin(seed * 127.1 + i * 311.7) * 43758.5453; return x - Math.floor(x); };

function MetaGrid({ rows, cols }: { rows: [string, string][]; cols: string }) {
  return (
    <dl className={`grid grid-cols-2 gap-px border border-[#FFFFFF]/15 bg-[#FFFFFF]/15 font-mono text-xs uppercase tracking-widest ${cols}`}>
      {rows.map(([k, v]) => (
        <div key={k} className="bg-[#0A0A0A] p-4 md:p-5">
          <dt className="text-[#9A9A9A]">{k}</dt>
          <dd className="mt-2 text-[#FFFFFF]">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function BooleanSequenceExhibition({ label = "006 / EXHIBITION", headline = "Trip 2026", intro = "Placeholder paragraph introducing the exhibition and where the sign field travels next.", statementBefore = "A field of signs becomes a", statementAccent = "landscape", statementAfter = "when you step back far enough.", meta = DEFAULT_META, galleryLabels = ["WIDE VIEW", "DETAIL A", "DETAIL B"], metaSecondary = DEFAULT_META_SECONDARY }: BooleanSequenceExhibitionProps) {
  return (
    <section className="font-boolean bg-[#0A0A0A] px-6 py-20 text-[#FFFFFF] md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="border-b border-[#FFFFFF]/15 pb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-[#9A9A9A]">{label}</p>
        <div className="mt-14 flex flex-wrap items-end justify-between gap-10">
          <h2 className="text-6xl font-bold leading-none tracking-tight md:text-8xl lg:text-[120px]">{headline}</h2>
          <p className="max-w-sm text-base leading-relaxed text-[#9A9A9A] md:text-lg">{intro}</p>
        </div>
        <div className="mt-16 grid aspect-[16/9] grid-cols-3 gap-px border border-[#FFFFFF]/20 bg-[#FFFFFF]/20">
          {[0, 1, 2].map((m) => (
            <div key={m} className="relative overflow-hidden bg-[#0A0A0A]">
              <div aria-hidden className="absolute inset-0 grid grid-cols-[repeat(12,minmax(0,1fr))] content-between p-4 font-mono text-[10px] leading-none md:text-xs">
                {Array.from({ length: 120 }, (_, i) => {
                  const first = rand(m + 6, i) > 0.5;
                  return <span key={i} className={first ? "text-[#FF2A1A]" : "text-[#FFFFFF]/30"}>{first ? "+" : "−"}</span>;
                })}
              </div>
              <p className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.3em] text-[#9A9A9A]">MONITOR 0{m + 1}</p>
            </div>
          ))}
        </div>
        <h3 className="mt-20 max-w-5xl text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl">
          {statementBefore} <span className="text-[#FF2A1A]">{statementAccent}</span> {statementAfter}
        </h3>
        <div className="mt-16"><MetaGrid rows={meta} cols="md:grid-cols-3" /></div>
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {galleryLabels.map((g, i) => (
            <figure key={g} className={`relative overflow-hidden border border-[#FFFFFF]/20 bg-[#FFFFFF]/5 ${i === 0 ? "aspect-[16/7] md:col-span-2" : "aspect-[4/3]"}`}>
              <span aria-hidden className="absolute inset-0 grid place-items-center font-mono text-7xl text-[#FF2A1A]/60 md:text-8xl">{i === 0 ? "+ −" : i === 1 ? "0 1" : "> <"}</span>
              <figcaption className="absolute bottom-4 left-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-[#9A9A9A]">{g} <ArrowUpRight className="h-3 w-3" /></figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-16"><MetaGrid rows={metaSecondary} cols="md:grid-cols-4" /></div>
      </div>
    </section>
  );
}
