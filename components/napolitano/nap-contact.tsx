import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
export interface NapContactProps { title?: string; email?: string; note?: string; }
export default function NapContact({ title = "Let’s create the next big project together", email = "hello@example.com", note = "Available for freelance WebGL and motion work" }: NapContactProps) {
  const [copied, setCopied] = useState(false);
  return (
    <section className="relative w-full overflow-hidden bg-[#000000] px-[16px] py-[72px] text-[#EEEEEE] md:px-[40px] md:py-[110px]" style={{ fontFamily: "Grotesk, Helvetica, Arial, sans-serif" }}>
      <div aria-hidden className="absolute -right-[120px] -top-[120px] size-[420px] rounded-full bg-[#D2FFCF] opacity-20 blur-[110px]" />
      <div className="relative mx-auto max-w-[1440px]">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#9F9C9C]" style={{ fontFamily: "'Grotesk Mono', ui-monospace, monospace" }}>Contact</p>
        <h2 className="mt-[22px] max-w-[980px] text-[clamp(40px,6.5vw,96px)] font-light leading-[1.02] tracking-[-0.02em]" style={{ fontFamily: "Futurist, Grotesk, Helvetica, Arial, sans-serif" }}>{title}</h2>
        <div className="mt-[40px] flex flex-wrap items-center gap-[12px]">
          <a href={"mailto:" + email} className="flex items-center gap-[10px] rounded-full bg-[#D2FFCF] px-[26px] py-[16px] text-[13px] font-semibold uppercase tracking-[0.14em] text-[#000000] transition hover:bg-[#FFFFFF]">Contact me <ArrowUpRight size={17} /></a>
          <button type="button" onClick={() => setCopied(true)} className="flex items-center gap-[10px] rounded-full border border-[#1F1F1F] bg-[#1F1F1F] px-[24px] py-[16px] text-[14px] transition hover:border-[#4F4D4D]">
            {copied ? <Check size={16} className="text-[#D2FFCF]" /> : <Copy size={16} />} {copied ? "Copied" : email}
          </button>
        </div>
        <div className="mt-[64px] flex flex-wrap items-center justify-between gap-[14px] border-t border-[#1F1F1F] pt-[22px] text-[12px] uppercase tracking-[0.16em] text-[#9F9C9C]" style={{ fontFamily: "'Grotesk Mono', ui-monospace, monospace" }}>
          <span>{note}</span><span>Onofrio Napolitano — Creative Dev</span><span>Legals · en / it</span>
        </div>
      </div>
    </section>
  );
}
