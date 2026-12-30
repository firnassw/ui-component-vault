import { useState } from "react";
import { Ruler } from "lucide-react";

export interface MichelInkProps { headline?: string; body?: string; glyphCount?: string; }

export default function MichelInk({ headline = "Renaissance ink, modern rendition", body = "Sublime proportion, rhythm and harmony: measured by the artist's eye, translated into a digital system. Every curve, line and serif designed with mathematical precision, consistent across the whole set.", glyphCount = "500+" }: MichelInkProps) {
  const [showGrid, setShowGrid] = useState(true);
  return (
    <section className="w-full bg-[#EDEDE9] text-[#171717]" style={{ fontFamily: "Michelangelus, Georgia, 'Times New Roman', serif" }}>
      <div className="mx-auto grid max-w-[1440px] gap-[48px] px-[16px] py-[80px] md:grid-cols-2 md:px-[40px] md:py-[120px]">
        <div>
          <p className="mb-[18px] flex items-center gap-[8px] text-[13px] uppercase tracking-[0.22em] text-[#5B74EB]"><Ruler size={15} /> Foundation</p>
          <h2 className="text-[clamp(36px,4.4vw,62px)] leading-[1.05]">{headline}</h2>
          <p className="mt-[28px] max-w-[520px] text-[18px] leading-[1.6] text-[#4D4D4D]">{body}</p>
          <div className="mt-[40px] flex items-end gap-[40px]">
            <div><p className="text-[56px] leading-none text-[#5B74EB]">{glyphCount}</p><p className="mt-[8px] text-[13px] uppercase tracking-[0.18em] text-[#4D4D4D]">Glyphs</p></div>
            <div><p className="text-[56px] leading-none">4</p><p className="mt-[8px] text-[13px] uppercase tracking-[0.18em] text-[#4D4D4D]">Styles</p></div>
          </div>
          <button type="button" onClick={() => setShowGrid(!showGrid)} aria-pressed={showGrid} className="mt-[40px] rounded-full border border-[#171717] px-[20px] py-[10px] text-[14px] italic transition hover:bg-[#171717] hover:text-[#FDD9FF]">
            {showGrid ? "Hide construction grid" : "Show construction grid"}
          </button>
        </div>
        <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[8px] bg-[#F5F5F5]">
          {showGrid && <div aria-hidden className="absolute inset-0" style={{ backgroundImage: "linear-gradient(#5B74EB33 1px, transparent 1px), linear-gradient(90deg, #5B74EB33 1px, transparent 1px)", backgroundSize: "44px 44px" }} />}
          <span aria-hidden className="relative select-none text-[clamp(200px,26vw,380px)] leading-none">R<span className="italic text-[#FF80EB]">g</span></span>
          <span aria-hidden className="absolute left-[8%] right-[8%] top-[24%] border-t border-dashed border-[#5B74EB]" />
          <span aria-hidden className="absolute bottom-[22%] left-[8%] right-[8%] border-t border-dashed border-[#FF80EB]" />
          <span className="absolute right-[16px] top-[16px] rounded-full bg-[#B2FFD0] px-[12px] py-[4px] text-[12px] italic">cap height 700</span>
        </div>
      </div>
    </section>
  );
}
