// Society — rebuild bersih (clean room) dari section booleanSequence; teks placeholder, tanpa aset asli.
// Perkiraan: field tanda dari jauh dibuat dari grid div kecil yang diskalakan, bukan gambar situs asli.

import { useState } from "react";
import { Gauge } from "lucide-react";

export type BooleanSequenceSocietyProps = { label?: string; headline?: string; body?: string; sliderLabel?: string; unit?: string };

const rand = (seed: number, i: number) => { const x = Math.sin(seed * 127.1 + i * 311.7) * 43758.5453; return x - Math.floor(x); };

export default function BooleanSequenceSociety({ label = "002 / SOCIETY", headline = "Seen from above, signs become a crowd.", body = "Placeholder paragraph about reading thousands of small decisions as one collective pattern.", sliderLabel = "ALTITUDE", unit = "M" }: BooleanSequenceSocietyProps) {
  const [altitude, setAltitude] = useState(42);

  return (
    <section className="font-boolean bg-[#0A0A0A] text-[#FFFFFF]">
      <div className="flex flex-col md:flex-row">
        <div className="flex flex-col px-6 py-20 md:w-[42%] md:px-10 md:py-32">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#9A9A9A]">{label}</p>
          <h2 className="mt-10 text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">{headline}</h2>
          <p className="mt-8 max-w-md text-base leading-relaxed text-[#9A9A9A] md:text-lg">{body}</p>
          <div className="mt-16 border-t border-[#FFFFFF]/15 pt-8 md:mt-auto">
            <label className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.3em] text-[#9A9A9A]">
              <span className="inline-flex items-center gap-2"><Gauge className="h-4 w-4 text-[#FF2A1A]" /> {sliderLabel}</span>
              <span className="text-[#FFFFFF]">{String(altitude * 10).padStart(4, "0")} {unit}</span>
            </label>
            <input type="range" min={0} max={100} value={altitude} onChange={(e) => setAltitude(Number(e.target.value))} className="mt-6 w-full accent-[#FF2A1A]" aria-label={sliderLabel} />
          </div>
        </div>
        <div className="relative min-h-[480px] flex-1 overflow-hidden border-t border-[#FFFFFF]/15 md:border-l md:border-t-0">
          <div aria-hidden className="absolute inset-0 grid grid-cols-[repeat(28,minmax(0,1fr))] content-between p-6 font-mono text-[9px] leading-none transition-transform duration-300" style={{ transform: `scale(${1 + altitude / 160})` }}>
            {Array.from({ length: 560 }, (_, i) => (
              <span key={i} className={rand(11, i) > 0.5 ? "text-[#FF2A1A]" : "text-[#FFFFFF]/25"}>{rand(5, i) > 0.5 ? "+" : "−"}</span>
            ))}
          </div>
          <p className="absolute right-6 top-6 border border-[#FFFFFF]/25 bg-[#0A0A0A] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.3em]">ALT {String(altitude * 10).padStart(4, "0")} {unit}</p>
        </div>
      </div>
    </section>
  );
}
