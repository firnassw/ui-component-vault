import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
export interface NapNavbarProps { greeting?: string; cta?: string; email?: string; }
const LINKS = ["01. Home", "02. Work", "03. About"];
export default function NapNavbar({ greeting = "Welcome", cta = "Contact me", email = "hello@example.com" }: NapNavbarProps) {
  const [open, setOpen] = useState(false);
  return (
    <header className="relative w-full bg-[#EEEEEE] px-[16px] py-[16px] text-[#1F1F1F] md:px-[40px]" style={{ fontFamily: "Grotesk, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-[16px]">
        <div className="flex items-center gap-[12px] rounded-full bg-[#FFFFFF] py-[8px] pl-[18px] pr-[8px] shadow-sm">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">{greeting}</span>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu" className="grid size-[34px] place-items-center rounded-full bg-[#1F1F1F] text-[#FFFFFF] transition hover:bg-[#000000]">
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
        <p className="hidden text-[12px] uppercase tracking-[0.18em] text-[#4F4D4D] md:block" style={{ fontFamily: "'Grotesk Mono', ui-monospace, monospace" }}>Creative Dev — Naples</p>
        <a href={"mailto:" + email} className="flex items-center gap-[8px] rounded-full bg-[#FFFFFF] py-[8px] pl-[18px] pr-[8px] text-[11px] font-semibold uppercase tracking-[0.18em] shadow-sm transition hover:bg-[#D2FFCF]">
          {cta}<span className="grid size-[34px] place-items-center rounded-full bg-[#1F1F1F] text-[#FFFFFF]"><ArrowUpRight size={16} /></span>
        </a>
      </div>
      {open && (
        <nav className="mx-auto mt-[14px] flex max-w-[1440px] flex-wrap gap-[8px]">
          {LINKS.map(l => <a key={l} href="#" className="rounded-full border border-[#D9D9D9] bg-[#FFFFFF] px-[16px] py-[9px] text-[13px] transition hover:border-[#1F1F1F]">{l}</a>)}
          <span className="rounded-full px-[10px] py-[9px] text-[12px] text-[#9F9C9C]" style={{ fontFamily: "'Grotesk Mono', ui-monospace, monospace" }}>en · it</span>
        </nav>
      )}
    </header>
  );
}
