import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
export interface NapMenuProps { title?: string; email?: string; legal?: string; }
const LINKS = [{ n: "01", label: "Home" }, { n: "02", label: "Work" }, { n: "03", label: "About" }];
export default function NapMenu({ title = "Let’s create the next big project together", email = "hello@example.com", legal = "Legals" }: NapMenuProps) {
  const [active, setActive] = useState("Work");
  return (
    <section className="w-full bg-[#000000] px-[16px] py-[48px] text-[#EEEEEE] md:px-[40px] md:py-[72px]" style={{ fontFamily: "Grotesk, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto grid max-w-[1440px] gap-[48px] lg:grid-cols-[1.2fr_1fr]">
        <nav className="flex flex-col">
          {LINKS.map(l => (
            <button key={l.n} type="button" onClick={() => setActive(l.label)} aria-pressed={active === l.label}
              className={"group flex items-baseline gap-[18px] border-b border-[#1F1F1F] py-[14px] text-left transition " + (active === l.label ? "text-[#FFFFFF]" : "text-[#4F4D4D] hover:text-[#9F9C9C]")}>
              <span className="text-[12px]" style={{ fontFamily: "'Grotesk Mono', ui-monospace, monospace" }}>{l.n}.</span>
              <span className="text-[clamp(44px,7vw,96px)] font-light leading-none tracking-[-0.02em]" style={{ fontFamily: "Futurist, Grotesk, Helvetica, Arial, sans-serif" }}>{l.label}</span>
              <ArrowUpRight className={"ml-auto transition " + (active === l.label ? "text-[#D2FFCF] opacity-100" : "opacity-0 group-hover:opacity-60")} size={28} />
            </button>
          ))}
        </nav>
        <div className="flex flex-col justify-between gap-[32px]">
          <div>
            <p className="max-w-[420px] text-[clamp(26px,3vw,40px)] leading-[1.15]" style={{ fontFamily: "Futurist, Grotesk, Helvetica, Arial, sans-serif" }}>{title}</p>
            <a href={"mailto:" + email} className="mt-[22px] inline-flex items-center gap-[10px] rounded-full bg-[#D2FFCF] px-[22px] py-[13px] text-[13px] font-semibold uppercase tracking-[0.14em] text-[#000000] transition hover:bg-[#FFFFFF]">Contact me <ArrowUpRight size={16} /></a>
            <p className="mt-[16px] text-[14px] text-[#9F9C9C]">{email}</p>
          </div>
          <div className="flex items-center justify-between border-t border-[#1F1F1F] pt-[18px] text-[12px] uppercase tracking-[0.16em] text-[#9F9C9C]" style={{ fontFamily: "'Grotesk Mono', ui-monospace, monospace" }}>
            <span>{legal}</span><span>en · it</span><span className="text-[#D2FFCF]">{active}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
