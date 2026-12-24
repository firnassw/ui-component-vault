// Rove Navbar — clean-room rebuild; violet header with cream menu pill.
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
export type RoveNavbarProps = { brand?: string; menuLabel?: string };
const DISPLAY = "'RoveOrbitGallant', 'Arial Black', Arial, sans-serif";
const SANS = "Inter, Arial, Helvetica, sans-serif";
const MONO = "'Fragment Mono', ui-monospace, monospace";
const LINKS = ["Home", "Work", "Studio", "Sandbox", "Contact"];
export default function RoveNavbar({ brand = "ROVE", menuLabel = "Menu" }: RoveNavbarProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  return (
    <header className="bg-[#6B00FF] text-[#FDFAE9]" style={{ fontFamily: SANS }}>
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <a href="#" style={{ fontFamily: DISPLAY }} className="text-[30px] font-black italic tracking-tight">{brand}<span className="text-[#FFC308]">.</span></a>
        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l, i) => <button key={l} onClick={() => setActive(i)} className={"rounded-full px-4 py-2 text-[14px] font-semibold transition " + (active === i ? "bg-[#FDFAE9] text-[#1F004B]" : "hover:bg-[#1F004B]/30")}>{l}</button>)}
        </nav>
        <button onClick={() => setOpen(!open)} className="flex items-center gap-2 rounded-full bg-[#FDFAE9] px-5 py-2.5 text-[13px] font-bold uppercase tracking-[0.12em] text-[#6B00FF] transition hover:bg-[#FFC308] hover:text-[#1F004B]">
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}{open ? "Close" : menuLabel}
        </button>
      </div>
      {open && (
        <nav className="mx-auto grid max-w-[1440px] gap-1 px-5 pb-8 sm:px-8 lg:px-12">
          {LINKS.map((l, i) => (
            <button key={l} onClick={() => { setActive(i); setOpen(false); }} className="group flex items-center justify-between border-b border-[#FDFAE9]/20 py-3 text-left">
              <span style={{ fontFamily: DISPLAY }} className="text-[clamp(32px,6vw,56px)] font-black uppercase leading-none">{l}</span>
              <span className="flex items-center gap-3"><span style={{ fontFamily: MONO }} className="text-[11px] text-[#FFABFC]">0{i + 1}</span><ArrowUpRight className="h-6 w-6 text-[#FFC308] transition-transform group-hover:translate-x-1" /></span>
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
