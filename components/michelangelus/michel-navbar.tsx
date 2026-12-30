import { useState } from "react";
import { Plus, X } from "lucide-react";

export interface MichelNavbarProps { brand?: string; items?: string[]; active?: string; }

export default function MichelNavbar({ brand = "Michelangelus", items = ["Foundation", "Research", "Typeface", "Glyphset", "Download"], active = "Foundation" }: MichelNavbarProps) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(active);
  return (
    <header className="w-full bg-[#F5F5F5] text-[#171717]" style={{ fontFamily: "Michelangelus, Georgia, 'Times New Roman', serif" }}>
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-[16px] px-[16px] md:px-[40px]">
        <a href="#" className="shrink-0 text-[17px] leading-none md:text-[19px]">
          <span className="font-bold text-[#FF80EB]">{brand}</span>
          <span className="italic text-[#4D4D4D]"> - New Typeface by </span>
          <span className="font-bold italic">Studiogusto</span>
        </a>
        <nav className="hidden items-center gap-[6px] lg:flex" aria-label="Primary">
          {items.map((item) => (
            <button key={item} type="button" onClick={() => setCurrent(item)} aria-pressed={current === item}
              className={"flex items-center gap-[24px] rounded-[6px] border px-[16px] py-[12px] text-[16px] transition " + (current === item ? "border-[#5B74EB] bg-white text-[#171717]" : "border-[#FF9CEF]/60 bg-white/60 text-[#4D4D4D] hover:border-[#5B74EB] hover:text-[#171717]")}>
              {item}<Plus size={14} strokeWidth={1.5} />
            </button>
          ))}
        </nav>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex items-center gap-[28px] rounded-[6px] border border-[#5B74EB] bg-white px-[16px] py-[12px] text-[16px] lg:hidden">
          {current}{open ? <X size={14} /> : <Plus size={14} />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-[#E5E5E5] px-[16px] py-[12px] lg:hidden" aria-label="Mobile">
          {items.map((item) => (
            <button key={item} type="button" onClick={() => { setCurrent(item); setOpen(false); }}
              className={"flex w-full items-center justify-between border-b border-[#EDEDE9] py-[14px] text-left text-[20px] " + (current === item ? "text-[#5B74EB]" : "text-[#171717]")}>
              {item}<Plus size={15} strokeWidth={1.5} />
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
