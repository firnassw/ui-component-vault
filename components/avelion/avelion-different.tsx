// Avelion Different — clean-room rebuild; why-different numbered feature grid.
import { useState } from "react";
import { Droplets, Gauge, Layers, Sparkles } from "lucide-react";
export type AvelionDifferentProps = { eyebrow?: string; body?: string };
const SANS = "'IBM Plex Sans', Arial, Helvetica, sans-serif";
const SERIF = "'Cormorant Garamond', Georgia, serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const ITEMS = [
  { icon: Droplets, title: "Easy water dispersion.", line: "Mixes easily into water for a simple, convenient daily ritual." },
  { icon: Gauge, title: "Enhanced bioavailability.", line: "Liquid-format formulations designed for efficient uptake." },
  { icon: Layers, title: "Structured release.", line: "A specialised process for a more gradual delivery of key actives over time." },
  { icon: Sparkles, title: "Everyday precision.", line: "Swiss-inspired design, premium ingredients, effortless usability." },
];
export default function AvelionDifferent({ eyebrow = "Precision nutrition for modern longevity", body = "Swiss-inspired formulation design with a refined liquid delivery format, created for effortless daily use." }: AvelionDifferentProps) {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-[#F5F4F1] text-[#0D0906]" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.3em] text-[#8A6B25]">{eyebrow}</p>
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <h2 className="text-[clamp(42px,5.5vw,76px)] font-medium leading-[1.05] lg:col-span-7">Why the drop<br />is <span style={{ fontFamily: SERIF }} className="italic text-[#8A6B25]">different</span></h2>
          <p className="self-end text-[17px] leading-[1.65] text-[#0D0906]/65 lg:col-span-5">{body}</p>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] border border-[#0D0906]/10 bg-[#0D0906]/10 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((it, i) => (
            <button key={it.title} onClick={() => setActive(i)} className={"p-7 text-left transition " + (active === i ? "bg-[#0D0906] text-[#F5F4F1]" : "bg-[#F5F4F1] hover:bg-[#F3DFA2]/40")}>
              <span className="flex items-center justify-between"><span style={{ fontFamily: MONO }} className="text-[11px] tracking-[0.3em] text-[#C9A44D]">0{i + 1}</span><it.icon className="h-6 w-6 text-[#C9A44D]" /></span>
              <span className="mt-14 block text-[23px] font-medium leading-[1.2]">{it.title}</span>
              <span className={"mt-3 block text-[15px] leading-[1.6] " + (active === i ? "text-[#F5F4F1]/65" : "text-[#0D0906]/60")}>{it.line}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
