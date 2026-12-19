// Alphabets — rebuild bersih (clean room) dari section booleanSequence; teks placeholder, tanpa aset asli.
// Perkiraan: kartu monitor dibuat dari div berbingkai dengan field tanda, bukan gambar situs asli.

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export type BooleanSequenceAlphabetsProps = { label?: string; headline?: string };

const CARDS = [
  { monitor: "MONITOR 01", title: "Plus / Minus", description: "Placeholder description of the red and black sign alphabet.", signs: ["+", "−"], bg: "#0A0A0A", first: "#FF2A1A", second: "#FFFFFF", signsLabel: "+ / −", coloursLabel: "RED / BLACK" },
  { monitor: "MONITOR 02", title: "Zero / One", description: "Placeholder description of the black and white binary alphabet.", signs: ["0", "1"], bg: "#FFFFFF", first: "#0A0A0A", second: "#9A9A9A", signsLabel: "0 / 1", coloursLabel: "BLACK / WHITE" },
  { monitor: "MONITOR 03", title: "Greater / Less", description: "Placeholder description of the blue and white comparison alphabet.", signs: [">", "<"], bg: "#2E4BFF", first: "#FFFFFF", second: "#FFC4C2", signsLabel: "> / <", coloursLabel: "BLUE / WHITE" },
];

const rand = (seed: number, i: number) => { const x = Math.sin(seed * 127.1 + i * 311.7) * 43758.5453; return x - Math.floor(x); };

export default function BooleanSequenceAlphabets({ label = "004 / ALPHABETS", headline = "Three alphabets" }: BooleanSequenceAlphabetsProps) {
  const [index, setIndex] = useState(0);

  return (
    <section className="font-boolean overflow-hidden bg-[#0A0A0A] px-6 py-20 text-[#FFFFFF] md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-8 border-b border-[#FFFFFF]/15 pb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#9A9A9A]">{label}</p>
            <h2 className="mt-8 text-5xl font-bold leading-none tracking-tight md:text-8xl">
              {headline} <span className="text-[#FF2A1A]">+</span>{" "}
              <span style={{ WebkitTextStroke: "2px #FFFFFF", color: "transparent" }}>−</span>
            </h2>
          </div>
          <div className="flex gap-3">
            <button type="button" aria-label="Previous" onClick={() => setIndex((i) => (i - 1 + CARDS.length) % CARDS.length)} className="grid h-11 w-11 place-items-center border border-[#FFFFFF]/25 hover:border-[#FF2A1A] hover:text-[#FF2A1A]"><ArrowLeft className="h-5 w-5" /></button>
            <button type="button" aria-label="Next" onClick={() => setIndex((i) => (i + 1) % CARDS.length)} className="grid h-11 w-11 place-items-center border border-[#FFFFFF]/25 hover:border-[#FF2A1A] hover:text-[#FF2A1A]"><ArrowRight className="h-5 w-5" /></button>
          </div>
        </div>
        <div className="mt-12 overflow-hidden">
          <div className="flex transition-transform duration-500" style={{ transform: `translateX(-${index * 100}%)` }}>
            {CARDS.map((card, c) => (
              <article key={card.monitor} className="grid w-full shrink-0 gap-10 md:grid-cols-2">
                <div className="relative aspect-[16/10] overflow-hidden border border-[#FFFFFF]/20" style={{ backgroundColor: card.bg }}>
                  <div aria-hidden className="absolute inset-0 grid grid-cols-[repeat(18,minmax(0,1fr))] content-between p-5 font-mono text-xs leading-none md:text-sm">
                    {Array.from({ length: 180 }, (_, i) => {
                      const first = rand(c + 4, i) > 0.5;
                      return <span key={i} style={{ color: first ? card.first : card.second, opacity: first ? 1 : 0.55 }}>{first ? card.signs[0] : card.signs[1]}</span>;
                    })}
                  </div>
                  <p className="absolute left-4 top-4 bg-[#0A0A0A] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.3em] text-[#FFFFFF]">{card.monitor}</p>
                </div>
                <div className="flex flex-col">
                  <h3 className="text-3xl font-bold tracking-tight md:text-5xl">{card.title}</h3>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-[#9A9A9A]">{card.description}</p>
                  <dl className="mt-auto pt-10 font-mono text-xs uppercase tracking-widest">
                    <div className="flex justify-between border-t border-[#FFFFFF]/15 py-4"><dt className="text-[#9A9A9A]">SIGNS</dt><dd>{card.signsLabel}</dd></div>
                    <div className="flex justify-between border-b border-t border-[#FFFFFF]/15 py-4"><dt className="text-[#9A9A9A]">COLOURS</dt><dd>{card.coloursLabel}</dd></div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.3em] text-[#9A9A9A]">{String(index + 1).padStart(2, "0")} / {String(CARDS.length).padStart(2, "0")}</p>
      </div>
    </section>
  );
}
