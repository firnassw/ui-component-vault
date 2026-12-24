// Avelion Collections — clean-room rebuild; chapter 04 four orbiting collections.
import { useState } from "react";
import { ArrowUpRight, Orbit } from "lucide-react";
export type AvelionCollectionsProps = { chapter?: string; body?: string };
const SANS = "'IBM Plex Sans', Arial, Helvetica, sans-serif";
const SERIF = "'Cormorant Garamond', Georgia, serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const ITEMS = [
  { name: "Essentials", line: "Daily foundations. Simple. Essential. Every day." },
  { name: "Performance", line: "Active support. Energy. Focus. Performance." },
  { name: "Longevity", line: "Healthy aging & resilience. Science for the long run." },
  { name: "In Development", line: "Next generation concepts." },
];
export default function AvelionCollections({ chapter = "04 — Four collections", body = "Four collections, each with its own role, all moving around the same idea." }: AvelionCollectionsProps) {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-[#120D09] text-[#F5F4F1]" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <p style={{ fontFamily: MONO }} className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-[#C9A44D]"><Orbit className="h-4 w-4" />{chapter}</p>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-[clamp(44px,6vw,80px)] font-medium leading-[1.04]">One system,<br /><span style={{ fontFamily: SERIF }} className="italic text-[#E8C874]">four orbits.</span></h2>
          <p className="max-w-[380px] text-[17px] leading-[1.6] text-[#F5F4F1]/65">{body}</p>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((it, i) => (
            <button key={it.name} onClick={() => setActive(i)} className={"group rounded-[28px] border p-7 text-left transition " + (active === i ? "border-[#E8C874] bg-[#21170E]" : "border-[#F5F4F1]/12 bg-[#181109] hover:border-[#C9A44D]/60")}>
              <span style={{ fontFamily: MONO }} className="text-[11px] tracking-[0.3em] text-[#C9A44D]">0{i + 1}</span>
              <span className="relative mx-auto my-10 block h-24 w-24">
                <span className="absolute inset-0 rounded-full border border-dashed border-[#C9A44D]/50" />
                <span className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(circle at 35% 35%, #F3DFA2, #C9A44D 60%, #8A6B25)" }} />
                <span className={"absolute h-2.5 w-2.5 rounded-full bg-[#E8C874] transition-all " + (active === i ? "left-[88%] top-[12%]" : "left-[6%] top-[70%]")} />
              </span>
              <span className="flex items-center justify-between text-[24px] font-medium">{it.name}<ArrowUpRight className="h-5 w-5 text-[#C9A44D]" /></span>
              <span className="mt-3 block text-[15px] leading-[1.55] text-[#F5F4F1]/60">{it.line}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
