import { useState } from "react";
import { ArrowDown } from "lucide-react";

export interface MichelHeroProps { headline?: string; eyebrow?: string; body?: string; }

export default function MichelHero({ headline = "A timeless serif, rooted in the spirit and grace of the San Pietro Basilica and the Pietà, drawn from the handwriting of a Renaissance master — Michelangelo.", eyebrow = "The master's soul, set in type", body = "The greatest works of the Renaissance followed clear proportions. Their universal beauty made them easy to comprehend and egalitarian — a font made for clear communication, turning thoughts into words." }: MichelHeroProps) {
  const [down, setDown] = useState(false);
  return (
    <section className="relative w-full overflow-hidden bg-[#5B74EB] text-white" style={{ fontFamily: "Michelangelus, Georgia, 'Times New Roman', serif" }}>
      <div aria-hidden className="absolute inset-0 opacity-70" style={{ backgroundImage: "radial-gradient(circle, #FF9CEF 1.6px, transparent 1.7px)", backgroundSize: "9px 9px" }} />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_60%,#FF9CEF_0%,transparent_52%)] opacity-80" />
      <span aria-hidden className="pointer-events-none absolute -left-[2%] top-[34%] select-none text-[clamp(220px,34vw,520px)] font-bold leading-none text-[#FF9CEF]">M</span>
      <span aria-hidden className="pointer-events-none absolute right-[-4%] top-[36%] hidden select-none text-[clamp(220px,30vw,460px)] font-bold leading-none text-[#FF9CEF]/90 md:block">A</span>
      <svg aria-hidden viewBox="0 0 400 560" className="absolute bottom-0 right-[8%] hidden h-[78%] opacity-90 sm:block">
        <path d="M200 30 q58 0 62 66 q3 48 -22 78 q74 22 96 96 q20 70 -8 150 l-14 140 l-228 0 l-16 -150 q-10 -86 44 -128 q-30 -34 -26 -92 q4 -70 44 -110 q26 -50 68 -50 Z" fill="#5B74EB" />
        <path d="M200 30 q58 0 62 66 q3 48 -22 78 q74 22 96 96 q20 70 -8 150 l-14 140 l-60 0 q40 -180 6 -300 q-26 -92 -60 -230 Z" fill="#FF9CEF" opacity="0.55" />
      </svg>
      <div className="relative mx-auto flex min-h-[680px] max-w-[1440px] flex-col justify-end px-[16px] pb-[48px] pt-[120px] md:min-h-[860px] md:px-[40px]">
        <p className="mb-[20px] text-[17px] italic text-[#FDD9FF]">{eyebrow}</p>
        <h1 className="max-w-[760px] text-[clamp(34px,4.6vw,64px)] font-normal leading-[1.08] tracking-[-0.01em]">{headline}</h1>
        <p className="mt-[36px] max-w-[640px] text-[16px] italic leading-[1.55] text-white/90 md:text-[18px]">{body}</p>
        <button type="button" onClick={() => setDown(!down)} className="mt-[44px] flex w-fit items-center gap-[10px] rounded-full border border-white/60 px-[20px] py-[10px] text-[14px] italic transition hover:bg-[#FF9CEF] hover:text-[#171717]">
          {down ? "Foundation" : "Scroll down"}<ArrowDown size={15} className={down ? "rotate-180 transition" : "animate-bounce"} />
        </button>
      </div>
    </section>
  );
}
