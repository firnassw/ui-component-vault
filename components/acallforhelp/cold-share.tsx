import { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
export interface ColdShareProps { title?: string; body?: string; }
export default function ColdShare({ title = "Can’t give money? Share the experience!", body = "One shared link can reach the person who walks past someone tonight — and knows what to do." }: ColdShareProps) {
  const [copied, setCopied] = useState(false);
  return (
    <section className="relative w-full overflow-hidden px-[16px] py-[80px] text-[#471700] md:px-[40px] md:py-[120px]" style={{ background: "linear-gradient(180deg,#B9C4DE 0%,#D8C9D8 34%,#EAD3D3 58%,#C3CFE6 82%,#F5F3F0 100%)", fontFamily: "'TeX Gyre Heros Cn', 'Helvetica Neue', Arial, sans-serif" }}>
      <div aria-hidden className="absolute inset-0" style={{ backgroundImage: "radial-gradient(#FFFFFF 1.4px, transparent 1.4px), radial-gradient(#FFFFFF 1px, transparent 1px)", backgroundSize: "130px 130px, 74px 74px", backgroundPosition: "0 0, 36px 48px", opacity: 0.75 }} />
      <div className="relative mx-auto max-w-[900px] text-center">
        <span className="mx-auto grid size-[72px] place-items-center rounded-full bg-[#471700] text-[#F5F0E3]"><Share2 size={30} /></span>
        <h2 className="mt-[30px] text-[clamp(40px,6.5vw,88px)] font-bold uppercase leading-[0.98]">{title}</h2>
        <p className="mx-auto mt-[22px] max-w-[540px] text-[19px] leading-[1.55]" style={{ fontFamily: "'EMS Felix', Georgia, serif" }}>{body}</p>
        <button type="button" onClick={() => setCopied(true)} className="mt-[34px] inline-flex items-center gap-[10px] rounded-full bg-[#471700] px-[28px] py-[16px] text-[13px] font-bold uppercase tracking-[0.16em] text-[#F5F0E3] transition hover:bg-[#B8433A]">
          {copied ? <Check size={16} /> : <Link2 size={16} />} {copied ? "Link copied" : "Copy share link"}
        </button>
      </div>
    </section>
  );
}
