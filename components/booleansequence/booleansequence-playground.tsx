// Playground — rebuild bersih (clean room) dari section booleanSequence; teks placeholder, tanpa aset asli.
// Perkiraan: field live dibuat dari grid div yang bereaksi ke slider, bukan canvas situs asli.

import { useState } from "react";
import { ArrowUpDown, Download, Maximize, Shuffle } from "lucide-react";

export type BooleanSequencePlaygroundProps = { label?: string; headline?: string; trueLabel?: string; falseLabel?: string };

const rand = (seed: number, i: number) => { const x = Math.sin(seed * 127.1 + i * 311.7) * 43758.5453; return x - Math.floor(x); };

export default function BooleanSequencePlayground({ label = "005 / PLAYGROUND", headline = "Try the rule yourself.", trueLabel = "TRUE", falseLabel = "FALSE" }: BooleanSequencePlaygroundProps) {
  const [trueChar, setTrueChar] = useState("+");
  const [falseChar, setFalseChar] = useState("−");
  const [swapped, setSwapped] = useState(false);
  const [noise, setNoise] = useState(40);
  const [cells, setCells] = useState(18);
  const [speed, setSpeed] = useState(50);
  const [seed, setSeed] = useState(1);

  const trueColor = swapped ? "#FFC4C2" : "#006BFF";
  const falseColor = swapped ? "#006BFF" : "#FFC4C2";
  const sliders = [
    { label: "NOISE GRAIN", value: noise, set: setNoise, min: 0, max: 100 },
    { label: "CELLS ACROSS", value: cells, set: setCells, min: 8, max: 32 },
    { label: "SPEED", value: speed, set: setSpeed, min: 0, max: 100 },
  ];

  return (
    <section className="font-boolean bg-[#FFC4C2]/40 px-6 py-20 text-[#006BFF] md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="border-b border-[#006BFF]/25 pb-6 font-mono text-[11px] uppercase tracking-[0.3em]">{label}</p>
        <h2 className="mt-12 max-w-3xl text-5xl font-bold leading-[0.98] tracking-tight md:text-7xl">{headline}</h2>
        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <div className="relative aspect-[16/11] overflow-hidden border border-[#006BFF] bg-[#FFFFFF]">
            <div aria-hidden className="absolute inset-0 grid content-between p-5 font-mono text-sm leading-none" style={{ gridTemplateColumns: `repeat(${cells}, minmax(0, 1fr))` }}>
              {Array.from({ length: cells * 11 }, (_, i) => {
                const isTrue = rand(seed, i) > noise / 100;
                return (
                  <span key={i} className={i % 7 === 0 ? "animate-pulse" : ""} style={{ color: isTrue ? trueColor : falseColor, opacity: 0.45 + rand(seed + 9, i) * 0.55, animationDuration: `${Math.max(0.4, 2.4 - speed / 50)}s` }}>{isTrue ? trueChar : falseChar}</span>
                );
              })}
            </div>
            <p className="absolute left-4 top-4 bg-[#006BFF] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.3em] text-[#FFFFFF]">LIVE FIELD</p>
          </div>
          <div className="font-mono text-xs uppercase tracking-widest">
            {[
              { label: trueLabel, color: trueColor, char: trueChar, set: setTrueChar },
              { label: falseLabel, color: falseColor, char: falseChar, set: setFalseChar },
            ].map((row) => (
              <div key={row.label} className="flex items-center gap-5 border-t border-[#006BFF]/25 py-5">
                <span className="h-10 w-10 shrink-0 border border-[#006BFF]/40" style={{ backgroundColor: row.color }} />
                <span className="flex-1">{row.label}<span className="mt-1 block text-[10px] opacity-70">{row.color}</span></span>
                <input value={row.char} maxLength={1} onChange={(e) => row.set(e.target.value || "·")} aria-label={`${row.label} sign`} className="h-12 w-14 border border-[#006BFF] bg-transparent text-center text-xl uppercase outline-none" />
              </div>
            ))}
            <button type="button" onClick={() => setSwapped((s) => !s)} className="mt-2 inline-flex items-center gap-2 border border-[#006BFF] px-5 py-3 hover:bg-[#006BFF] hover:text-[#FFFFFF]">
              <ArrowUpDown className="h-4 w-4" /> SWAP COLOURS
            </button>
            <div className="mt-10 space-y-7">
              {sliders.map((s) => (
                <label key={s.label} className="block">
                  <span className="flex justify-between"><span>{s.label}</span><span>{s.value}</span></span>
                  <input type="range" min={s.min} max={s.max} value={s.value} onChange={(e) => s.set(Number(e.target.value))} className="mt-3 w-full accent-[#006BFF]" aria-label={s.label} />
                </label>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <button type="button" onClick={() => setSeed((s) => s + 1)} className="inline-flex items-center gap-2 bg-[#006BFF] px-5 py-3 text-[#FFFFFF] hover:opacity-90"><Shuffle className="h-4 w-4" /> RANDOM</button>
              <button type="button" className="inline-flex items-center gap-2 border border-[#006BFF] px-5 py-3 hover:bg-[#006BFF] hover:text-[#FFFFFF]"><Maximize className="h-4 w-4" /> FULLSCREEN</button>
              <button type="button" className="inline-flex items-center gap-2 border border-[#006BFF] px-5 py-3 hover:bg-[#006BFF] hover:text-[#FFFFFF]"><Download className="h-4 w-4" /> SAVE PNG</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
