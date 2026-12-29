import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";

interface VonderIntroProps { eyebrow?: string; headline?: string; filmLabel?: string; }

export default function VonderIntro({ eyebrow = "The idea", headline = "Eyewear that integrates seamlessly into the way you already think.", filmLabel = "Watch the film" }: VonderIntroProps) {
  const [playing, setPlaying] = useState(false);
  return (
    <section style={{ fontFamily: "'Zalando Sans',Helvetica,Arial,sans-serif" }} className="bg-[#EFEEE9] px-4 py-20 text-[#0F0F0F] md:px-6 md:py-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-center justify-between border-t border-[#0F0F0F]/20 pt-4 text-[11px] uppercase tracking-[0.2em]">
          <span>{eyebrow}</span><span className="text-[#0F0F0F]/50">01 — Manifesto</span>
        </div>
        <h2 style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="mt-12 max-w-[1100px] text-[clamp(40px,6vw,92px)] font-normal leading-[1.02] tracking-[-0.01em]">
          {headline.split("seamlessly")[0]}<em className="italic">seamlessly</em>{headline.split("seamlessly")[1] ?? ""}
        </h2>
        <div className="mt-14 grid gap-10 md:grid-cols-12">
          <p className="max-w-[420px] text-[17px] leading-[1.65] text-[#0F0F0F]/70 md:col-span-4">
            Premium materials, hand-finished acetate and optics made to disappear on your face — so the intelligence can stay in the background, until you ask for it.
          </p>
          <div className="md:col-span-2">
            <p style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="text-[64px] leading-none">6</p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-[#0F0F0F]/55">Models<br />Three frames</p>
          </div>
          <button onClick={() => setPlaying(!playing)} className="group relative overflow-hidden bg-[#161616] text-left text-[#EFEEE9] md:col-span-6">
            <svg aria-hidden viewBox="0 0 800 420" className="block h-[300px] w-full md:h-[360px]" preserveAspectRatio="xMidYMid slice">
              <rect width="800" height="420" fill="#161616" />
              <circle cx="620" cy="90" r="180" fill="#1C1F21" />
              <circle cx="140" cy="360" r="150" fill="#0034DE" opacity="0.28" />
              <g stroke="#EFEEE9" strokeWidth="7" fill="none"><rect x="230" y="170" width="150" height="104" rx="26" /><rect x="420" y="170" width="150" height="104" rx="26" /><path d="M380 196 C392 186 408 186 420 196" /></g>
              <circle cx="578" cy="196" r="6" fill="#0034DE" />
            </svg>
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5">
              <span className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.14em]">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#EFEEE9] text-[#0F0F0F] transition group-hover:scale-105"><Play size={16} fill="currentColor" /></span>
                {playing ? "Playing — placeholder" : filmLabel}
              </span>
              <span className="text-[13px] text-[#EFEEE9]/60">(03:07)</span>
            </span>
          </button>
        </div>
        <a href="#" className="mt-12 inline-flex items-center gap-2 border-b border-[#0F0F0F] pb-1 text-[13px] font-medium uppercase tracking-[0.14em]">Explore the frames <ArrowUpRight size={16} /></a>
      </div>
    </section>
  );
}
