import { useState } from "react";
import { Menu, X } from "lucide-react";

export interface PryzmNavbarProps { brand?: string; items?: string[]; ctaLabel?: string; }

export default function PryzmNavbar({ brand = "Pryzm", items = ["Inspiration", "Lab", "Pricing"], ctaLabel = "Open studio" }: PryzmNavbarProps) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(items[0]);
  return (
    <header className="w-full bg-[#0A0A0A] text-[#FAFAFA]" style={{ fontFamily: "Inter, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-[16px] px-[16px] md:px-[40px]">
        <div className="flex items-center gap-[36px]">
          <a href="#" className="text-[26px] leading-none" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>{brand}</a>
          <nav className="hidden items-center gap-[28px] md:flex" aria-label="Primary">
            {items.map((item) => (
              <button key={item} type="button" onClick={() => setCurrent(item)} aria-pressed={current === item}
                className={"text-[15px] transition " + (current === item ? "text-[#FAFAFA]" : "text-[#A1A1A1] hover:text-[#FAFAFA]")}>{item}</button>
            ))}
          </nav>
        </div>
        <div className="hidden items-center gap-[8px] md:flex">
          <a href="#" className="rounded-[8px] bg-[#262626] px-[16px] py-[9px] text-[14px] transition hover:bg-[#FAFAFA] hover:text-[#0A0A0A]">{ctaLabel}</a>
          <a href="#" className="rounded-[8px] bg-[#262626] px-[16px] py-[9px] text-[14px] text-[#E5E5E5] transition hover:bg-[#FAFAFA] hover:text-[#0A0A0A]">Sign in</a>
        </div>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu" className="rounded-[8px] bg-[#262626] p-[10px] md:hidden">
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-[#262626] px-[16px] py-[12px] md:hidden" aria-label="Mobile">
          {items.map((item) => (
            <button key={item} type="button" onClick={() => { setCurrent(item); setOpen(false); }} className="block w-full py-[12px] text-left text-[17px] text-[#E5E5E5]">{item}</button>
          ))}
          <a href="#" className="mt-[8px] block rounded-[8px] bg-[#FAFAFA] px-[16px] py-[12px] text-center text-[15px] font-medium text-[#0A0A0A]">{ctaLabel}</a>
        </nav>
      )}
    </header>
  );
}
