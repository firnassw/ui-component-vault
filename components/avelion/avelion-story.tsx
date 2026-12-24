// Avelion Story — clean-room rebuild; editorial story with proof chips.
import { useState } from "react";
import { BookOpen, Check } from "lucide-react";
export type AvelionStoryProps = { eyebrow?: string };
const SANS = "'IBM Plex Sans', Arial, Helvetica, sans-serif";
const SERIF = "'Cormorant Garamond', Georgia, serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const CHIPS = ["Swiss engineered", "Premium quality", "Designed for bioavailability", "Structured delivery", "Built for daily use"];
const PARAS = [
  "Not every supplement works the same way. This one was created to combine clarity, convenience and advanced delivery design in one premium daily format.",
  "By pairing a liquid system with easy water dispersion and a refined release concept, it fits modern routines while supporting a smoother, more consistent experience.",
  "The result is a product line engineered for people who want more from everyday wellness: better usability, elevated quality and intelligent daily performance support.",
];
export default function AvelionStory({ eyebrow = "The story" }: AvelionStoryProps) {
  const [chip, setChip] = useState(0);
  return (
    <section className="bg-[#F5F4F1] text-[#0D0906]" style={{ fontFamily: SANS }}>
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-28">
        <div className="lg:col-span-5">
          <p style={{ fontFamily: MONO }} className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-[#8A6B25]"><BookOpen className="h-4 w-4" />{eyebrow}</p>
          <h2 className="mt-8 text-[clamp(42px,5vw,68px)] font-medium leading-[1.06]">Clarity, in<br /><span style={{ fontFamily: SERIF }} className="italic text-[#8A6B25]">one drop.</span></h2>
          <div aria-hidden className="mt-12 h-[300px] rounded-[28px] border border-[#C9A44D]/40" style={{ background: "radial-gradient(circle at 70% 30%, #F3DFA2, #C9A44D 45%, #21170E 100%)" }} />
        </div>
        <div className="lg:col-span-7">
          {PARAS.map((p, i) => <p key={i} className={"text-[20px] leading-[1.7] text-[#0D0906]/75 " + (i > 0 ? "mt-7" : "")}>{i === 0 ? <span style={{ fontFamily: SERIF }} className="float-left mr-3 text-[72px] italic leading-[0.8] text-[#C9A44D]">N</span> : null}{i === 0 ? p.slice(1) : p}</p>)}
          <div className="mt-12 flex flex-wrap gap-2 border-t border-[#0D0906]/10 pt-8">
            {CHIPS.map((c, i) => <button key={c} onClick={() => setChip(i)} className={"flex items-center gap-2 rounded-full border px-4 py-2.5 text-[13px] transition " + (chip === i ? "border-[#0D0906] bg-[#0D0906] text-[#F3DFA2]" : "border-[#0D0906]/20 hover:border-[#8A6B25]")}>{chip === i && <Check className="h-3.5 w-3.5 text-[#E8C874]" />}{c}</button>)}
          </div>
        </div>
      </div>
    </section>
  );
}
