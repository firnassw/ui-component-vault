import { useState } from "react";
import { ArrowDownToLine, Check } from "lucide-react";

export interface MichelDownloadProps { headline?: string; body?: string; ctaLabel?: string; }

export default function MichelDownload({ headline = "Download Michelangelus", body = "A typeface designed by Studiogusto for Fabbrica di San Pietro in Vaticano, licensed to and distributed by Microsoft.", ctaLabel = "Download the typeface" }: MichelDownloadProps) {
  const [done, setDone] = useState(false);
  return (
    <section className="relative w-full overflow-hidden bg-[#5B74EB] text-white" style={{ fontFamily: "Michelangelus, Georgia, 'Times New Roman', serif" }}>
      <div aria-hidden className="absolute inset-0 opacity-60" style={{ backgroundImage: "radial-gradient(circle, #FF9CEF 1.6px, transparent 1.7px)", backgroundSize: "9px 9px" }} />
      <span aria-hidden className="pointer-events-none absolute -right-[3%] top-1/2 -translate-y-1/2 select-none text-[clamp(240px,36vw,540px)] font-bold italic leading-none text-[#FF9CEF]">M</span>
      <div className="relative mx-auto max-w-[1440px] px-[16px] py-[90px] md:px-[40px] md:py-[140px]">
        <p className="mb-[18px] text-[13px] uppercase tracking-[0.22em] text-[#FDD9FF]">Download</p>
        <h2 className="max-w-[760px] text-[clamp(42px,6vw,88px)] leading-[1.02]">{headline}</h2>
        <p className="mt-[26px] max-w-[560px] text-[18px] italic leading-[1.6] text-white/90">{body}</p>
        <div className="mt-[40px] flex flex-wrap items-center gap-[14px]">
          <button type="button" onClick={() => setDone(true)} className="flex items-center gap-[10px] rounded-full bg-[#171717] px-[28px] py-[15px] text-[16px] text-[#F5F5F5] transition hover:bg-[#FF9CEF] hover:text-[#171717]">
            {done ? <Check size={18} /> : <ArrowDownToLine size={18} />}{done ? "Added to your library" : ctaLabel}
          </button>
          <span className="rounded-full border border-white/50 px-[16px] py-[9px] text-[14px] italic">4 styles · 500+ glyphs</span>
          <span className="rounded-full bg-[#B2FFD0] px-[16px] py-[9px] text-[14px] italic text-[#171717]">Regular · Italic · Bold · Bold Italic</span>
        </div>
      </div>
    </section>
  );
}
