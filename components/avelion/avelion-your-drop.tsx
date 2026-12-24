// Avelion Your Drop — clean-room rebuild; chapter 08 closing product call.
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
export type AvelionYourDropProps = { chapter?: string; ctaLabel?: string };
const SANS = "'IBM Plex Sans', Arial, Helvetica, sans-serif";
const SERIF = "'Cormorant Garamond', Georgia, serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const PATHS = ["Essentials", "Performance", "Longevity"];
export default function AvelionYourDrop({ chapter = "08 — Your drop", ctaLabel = "Explore the collections" }: AvelionYourDropProps) {
  const [path, setPath] = useState(0);
  return (
    <section className="bg-[#0D0906] text-[#F5F4F1]" style={{ fontFamily: SANS }}>
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-28">
        <div>
          <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.3em] text-[#C9A44D]">{chapter}</p>
          <h2 className="mt-6 text-[clamp(44px,6vw,80px)] font-medium leading-[1.04]">Your daily drop,<br /><span style={{ fontFamily: SERIF }} className="italic text-[#E8C874]">in one bottle.</span></h2>
          <p className="mt-6 max-w-[480px] text-[18px] leading-[1.65] text-[#F5F4F1]/70">Four collections, one format, one daily step. Find the formula that fits your routine.</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {PATHS.map((p, i) => <button key={p} onClick={() => setPath(i)} className={"flex items-center gap-2 rounded-full border px-5 py-3 text-[14px] transition " + (path === i ? "border-[#E8C874] bg-[#E8C874] text-[#0D0906]" : "border-[#F5F4F1]/25 hover:border-[#C9A44D]")}>{path === i && <Check className="h-4 w-4" />}{p}</button>)}
          </div>
          <a href="#" className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#F5F4F1] px-7 py-4 text-[15px] font-medium text-[#0D0906] transition hover:bg-[#F3DFA2]">{ctaLabel}<ArrowRight className="h-4 w-4" /></a>
          <p className="mt-8 max-w-[460px] text-[12px] leading-[1.6] text-[#F5F4F1]/40">Food supplements are not a substitute for a varied, balanced diet and a healthy lifestyle.</p>
        </div>
        <div className="relative mx-auto flex h-[520px] w-full max-w-[420px] items-end justify-center">
          <div aria-hidden className="absolute bottom-0 h-[440px] w-[250px] rounded-t-[40px] rounded-b-[30px] border border-[#E8C874]/50" style={{ background: "linear-gradient(165deg,#21170E,#0D0906 55%,#8A6B25)" }} />
          <div aria-hidden className="absolute bottom-[440px] h-16 w-20 rounded-t-2xl border border-[#C9A44D]/40 bg-[#181109]" />
          <div className="relative mb-28 text-center">
            <p style={{ fontFamily: MONO }} className="text-[10px] uppercase tracking-[0.4em] text-[#C9A44D]">iDrops</p>
            <p style={{ fontFamily: SERIF }} className="mt-3 text-[44px] italic leading-none text-[#F3DFA2]">{PATHS[path]}</p>
            <p style={{ fontFamily: MONO }} className="mt-4 text-[11px] tracking-[0.3em] text-[#F5F4F1]/60">30 ML · 1 ML / DAY</p>
          </div>
        </div>
      </div>
    </section>
  );
}
