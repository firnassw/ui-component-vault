import { useState } from "react";
import { MessageCircleHeart } from "lucide-react";
export interface ColdQuestionProps { title?: string; body?: string; prompt?: string; }
export default function ColdQuestion({ title = "Help starts with a question.", body = "Talk to them first and ask if they’d like help. Whether they accept it is their choice.", prompt = "“Would you like some help tonight?”" }: ColdQuestionProps) {
  const [asked, setAsked] = useState(false);
  return (
    <section className="relative w-full overflow-hidden bg-[#1F2A44] px-[16px] py-[80px] text-[#F5F0E3] md:px-[40px] md:py-[120px]" style={{ fontFamily: "'TeX Gyre Heros Cn', 'Helvetica Neue', Arial, sans-serif" }}>
      <div aria-hidden className="absolute inset-0" style={{ backgroundImage: "radial-gradient(#FFFFFF 1.4px, transparent 1.4px), radial-gradient(#FFFFFF 1px, transparent 1px)", backgroundSize: "130px 130px, 74px 74px", backgroundPosition: "0 0, 36px 48px", opacity: 0.75 }} />
      <div className="relative mx-auto max-w-[1240px]">
        <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#E5484D]">02 — Ask</p>
        <div className="mt-[20px] grid items-end gap-[40px] lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-[clamp(44px,7vw,104px)] font-bold uppercase leading-[0.96]">{title}</h2>
            <p className="mt-[24px] max-w-[520px] text-[19px] leading-[1.55] text-[#F5F0E3]/85" style={{ fontFamily: "'EMS Felix', Georgia, serif" }}>{body}</p>
          </div>
          <div className="rounded-[20px] bg-[#F5F0E3] p-[28px] text-[#471700]">
            <MessageCircleHeart size={30} className="text-[#B8433A]" />
            <p className="mt-[22px] text-[30px] leading-[1.2]" style={{ fontFamily: "'EMS Felix', Georgia, serif" }}>{prompt}</p>
            <button type="button" onClick={() => setAsked(!asked)} aria-pressed={asked} className="mt-[26px] rounded-full bg-[#471700] px-[22px] py-[13px] text-[12px] font-bold uppercase tracking-[0.16em] text-[#F5F0E3] transition hover:bg-[#B8433A]">
              {asked ? "Respect their answer" : "Ask first"}
            </button>
            {asked && <p className="mt-[16px] text-[15px] leading-[1.5] text-[#471700]/75" style={{ fontFamily: "'EMS Felix', Georgia, serif" }}>Yes or no — either answer deserves respect. If they say yes, make the call.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
