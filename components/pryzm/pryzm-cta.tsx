import { useState } from "react";
import { ArrowRight } from "lucide-react";

export interface PryzmCtaProps { headline?: string; body?: string; ctaLabel?: string; }

const LOOKS = [
  { name: "Fluted Ember", bg: "repeating-linear-gradient(90deg,#FE6E00 0 18px,#8f1d04 18px 34px,#2a0a3a 34px 48px)" },
  { name: "Nebula Cobalt", bg: "radial-gradient(circle at 30% 40%,#77D4FF,#123a9a 52%,#0a1030)" },
  { name: "Bloom Blur", bg: "radial-gradient(circle at 42% 42%,#fff3e2,#f4a988 48%,#c96a7a)" },
];

export default function PryzmCta({ headline = "Your next background is a minute away.", body = "Open the studio and make something no one else has.", ctaLabel = "Open studio" }: PryzmCtaProps) {
  const [look, setLook] = useState(0);
  return (
    <section className="relative w-full overflow-hidden bg-[#0A0A0A] text-[#FAFAFA]" style={{ fontFamily: "Inter, Helvetica, Arial, sans-serif" }}>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[46%] opacity-70 transition-all duration-700" style={{ background: LOOKS[look].bg, maskImage: "linear-gradient(to top, black 30%, transparent)", WebkitMaskImage: "linear-gradient(to top, black 30%, transparent)" }} />
      <div className="relative mx-auto max-w-[1440px] px-[16px] py-[90px] text-center md:px-[40px] md:py-[140px]">
        <div className="mx-auto mb-[36px] flex w-fit gap-[8px]" role="group" aria-label="Preview looks">
          {LOOKS.map((l, i) => (
            <button key={l.name} type="button" onClick={() => setLook(i)} aria-pressed={look === i} aria-label={l.name}
              className={"h-[54px] w-[82px] rounded-[10px] border-2 transition " + (look === i ? "border-[#FAFAFA]" : "border-transparent opacity-60 hover:opacity-100")} style={{ background: l.bg }} />
          ))}
        </div>
        <h2 className="mx-auto max-w-[900px] text-[clamp(40px,6vw,84px)] font-semibold leading-[1.03] tracking-[-0.02em]" style={{ fontFamily: "Poppins, Helvetica, Arial, sans-serif" }}>{headline}</h2>
        <p className="mx-auto mt-[22px] max-w-[480px] text-[17px] leading-[1.6] text-[#E5E5E5]">{body}</p>
        <div className="mt-[36px] flex flex-wrap justify-center gap-[10px]">
          <a href="#" className="flex items-center gap-[8px] rounded-[8px] bg-[#FAFAFA] px-[24px] py-[14px] text-[15px] font-medium text-[#0A0A0A] transition hover:bg-[#E5E5E5]">{ctaLabel}<ArrowRight size={16} /></a>
          <a href="#" className="rounded-[8px] border border-[#262626] bg-[#171717]/80 px-[24px] py-[14px] text-[15px] transition hover:border-[#A1A1A1]">See pricing</a>
        </div>
        <p className="mt-[28px] text-[12px] text-[#A1A1A1]" style={{ fontFamily: "'Geist Mono', ui-monospace, monospace" }}>{LOOKS[look].name} · made in your browser</p>
      </div>
    </section>
  );
}
