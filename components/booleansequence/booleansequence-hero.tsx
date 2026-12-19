// Hero — rebuild bersih (clean room) dari section booleanSequence; teks placeholder, tanpa aset asli.
// Perkiraan: field generatif dibuat dari grid div deterministik, bukan canvas situs asli.

import { useState } from "react";
import { MousePointerClick } from "lucide-react";

export type BooleanSequenceHeroProps = { label?: string; headline?: string; subtext?: string; sideNote?: string; hint?: string };

const COLS = 16;
const ROWS = 12;
const rand = (seed: number, i: number) => { const x = Math.sin(seed * 127.1 + i * 311.7) * 43758.5453; return x - Math.floor(x); };

export default function BooleanSequenceHero({ label = "000 / BOOLEAN SEQUENCE", headline = "Every sign decides.", subtext = "A GENERATIVE FIELD OF PLUS AND MINUS", sideNote = "PLACEHOLDER NOTE — TWO SIGNS, ONE RULE, ENDLESS COMBINATIONS ACROSS THE GRID.", hint = "CLICK THE FIELD" }: BooleanSequenceHeroProps) {
  const [wave, setWave] = useState(0);

  return (
    <section onClick={() => setWave((w) => w + 1)} className="font-boolean relative cursor-pointer overflow-hidden bg-[#0A0A0A] px-6 py-20 text-[#FFFFFF] md:px-10 md:py-32" title={hint}>
      <div aria-hidden className="pointer-events-none absolute inset-0 grid content-between p-4 md:p-6" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}>
        {Array.from({ length: COLS * ROWS }, (_, i) => {
          const col = i % COLS;
          const row = Math.floor(i / COLS);
          const plus = Math.sin(col * 0.55 + wave * 0.9) + Math.cos(row * 0.6 - wave * 0.4) > 0;
          const red = rand(wave + 1, i) > 0.45;
          return (
            <span key={i} className={`grid aspect-square place-items-center font-mono text-[10px] leading-none md:text-sm ${red ? "text-[#FF2A1A]" : "text-[#FFFFFF]/20"} ${i % 17 === 0 ? "animate-pulse" : ""}`}>{plus ? "+" : "−"}</span>
          );
        })}
      </div>
      <div className="pointer-events-none relative mx-auto flex min-h-[520px] max-w-7xl flex-col md:min-h-[640px]">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#9A9A9A]">{label}</p>
        <div className="mt-auto max-w-4xl">
          <h1 className="text-6xl font-bold leading-[0.95] tracking-tight md:text-8xl lg:text-[120px]">{headline}</h1>
          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.3em] text-[#FF2A1A]">{subtext}</p>
        </div>
        <div className="mt-16 flex flex-wrap items-end justify-between gap-8">
          <span className="inline-flex items-center gap-2 border border-[#FFFFFF]/25 px-4 py-2 font-mono text-[10px] uppercase tracking-widest"><MousePointerClick className="h-4 w-4" /> {hint}</span>
          <p className="max-w-xs text-right font-mono text-[11px] uppercase leading-relaxed tracking-widest text-[#9A9A9A]">{sideNote}</p>
        </div>
      </div>
    </section>
  );
}
