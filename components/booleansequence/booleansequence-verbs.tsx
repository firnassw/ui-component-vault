// Verbs — rebuild bersih (clean room) dari section booleanSequence; teks placeholder, tanpa aset asli.
// Perkiraan: panel field per kata kerja dibuat dari grid div deterministik, bukan canvas situs asli.

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export type BooleanSequenceVerb = { title: string; description: string; signs: [string, string] };
export type BooleanSequenceVerbsProps = { label?: string; headline?: string; items?: BooleanSequenceVerb[] };

const DEFAULT_ITEMS: BooleanSequenceVerb[] = [
  { title: "Combine", description: "Placeholder description of adding one state to another.", signs: ["+", "−"] },
  { title: "Decide", description: "Placeholder description of choosing between two states.", signs: ["0", "1"] },
  { title: "Compare", description: "Placeholder description of weighing one side against the other.", signs: [">", "<"] },
  { title: "Resolve", description: "Placeholder description of settling into a final state.", signs: ["=", "≠"] },
];

const rand = (seed: number, i: number) => { const x = Math.sin(seed * 127.1 + i * 311.7) * 43758.5453; return x - Math.floor(x); };

export default function BooleanSequenceVerbs({ label = "003 / VERBS", headline = "One rule, four verbs.", items = DEFAULT_ITEMS }: BooleanSequenceVerbsProps) {
  const [active, setActive] = useState(0);
  const current = items[active] ?? DEFAULT_ITEMS[0];

  return (
    <section className="font-boolean bg-[#0A0A0A] px-6 py-20 text-[#FFFFFF] md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="border-b border-[#FFFFFF]/15 pb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-[#9A9A9A]">{label}</p>
        <div className="mt-16 grid gap-16 md:grid-cols-2">
          <div>
            {items.map((item, i) => (
              <button key={item.title} type="button" onClick={() => setActive(i)} aria-pressed={active === i} className="flex w-full items-start gap-6 border-t border-[#FFFFFF]/15 py-6 text-left last:border-b">
                <span className={`pt-2 font-mono text-xs tracking-widest ${active === i ? "text-[#FF2A1A]" : "text-[#9A9A9A]"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">
                  <span className={`block text-3xl font-bold tracking-tight md:text-4xl ${active === i ? "text-[#FFFFFF]" : "text-[#FFFFFF]/50"}`}>{item.title}</span>
                  <span className="mt-2 block max-w-md text-sm leading-relaxed text-[#9A9A9A] md:text-base">{item.description}</span>
                </span>
                {active === i && <ArrowRight className="mt-3 h-5 w-5 shrink-0 text-[#FF2A1A]" />}
              </button>
            ))}
          </div>
          <div>
            <h2 className="text-4xl font-bold leading-[1.02] tracking-tight text-[#FF2A1A] md:text-6xl">{headline}</h2>
            <div className="relative mt-10 aspect-[16/10] overflow-hidden border border-[#FFFFFF]/20">
              <div aria-hidden className="absolute inset-0 grid grid-cols-[repeat(20,minmax(0,1fr))] content-between p-5 font-mono text-xs leading-none md:text-sm">
                {Array.from({ length: 240 }, (_, i) => {
                  const first = rand(active + 2, i) > 0.5;
                  return <span key={i} className={first ? "text-[#FF2A1A]" : "text-[#FFFFFF]/30"}>{first ? current.signs[0] : current.signs[1]}</span>;
                })}
              </div>
              <p className="absolute bottom-4 left-4 bg-[#0A0A0A] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.3em]">{current.title} — {current.signs[0]} / {current.signs[1]}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
