// Avelion Paths — clean-room rebuild; three daily-system paths with product codes.
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
export type AvelionPathsProps = { body?: string };
const SANS = "'IBM Plex Sans', Arial, Helvetica, sans-serif";
const SERIF = "'Cormorant Garamond', Georgia, serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const PATHS = [
  { name: "Essentials", line: "Foundation for today", codes: "CORE · SHIELD · SUN" },
  { name: "Performance", line: "Potential in motion", codes: "FOCUS · DRIVE · CONTROL · REPAIR · BOOST" },
  { name: "Longevity", line: "Tomorrow, well lived", codes: "RECOVER · EVOLVE · CELL · IMMUNE" },
];
export default function AvelionPaths({ body = "Explore liquid formulations designed for the way you want to live." }: AvelionPathsProps) {
  const [active, setActive] = useState(1);
  return (
    <section className="bg-[#120D09] text-[#F5F4F1]" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <h2 className="text-[clamp(42px,6vw,80px)] font-medium leading-[1.04]">Three paths.<br /><span style={{ fontFamily: SERIF }} className="italic text-[#E8C874]">One daily system.</span></h2>
        <p className="mt-6 max-w-[520px] text-[17px] leading-[1.65] text-[#F5F4F1]/65">{body}</p>
        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {PATHS.map((p, i) => (
            <button key={p.name} onClick={() => setActive(i)} className={"rounded-[28px] border p-8 text-left transition " + (active === i ? "border-[#E8C874] bg-[#21170E]" : "border-[#F5F4F1]/12 bg-[#181109] hover:border-[#C9A44D]/60")}>
              <span className="flex items-center justify-between"><span style={{ fontFamily: MONO }} className="text-[11px] tracking-[0.3em] text-[#C9A44D]">0{i + 1}</span><ArrowUpRight className="h-5 w-5 text-[#C9A44D]" /></span>
              <span style={{ fontFamily: SERIF }} className="mt-16 block text-[44px] italic leading-none text-[#F3DFA2]">{p.name}</span>
              <span className="mt-4 block text-[18px]">{p.line}</span>
              <span style={{ fontFamily: MONO }} className="mt-8 block border-t border-[#F5F4F1]/12 pt-5 text-[11px] leading-[1.9] tracking-[0.2em] text-[#F5F4F1]/55">{p.codes}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
