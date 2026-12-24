// Avelion Navbar — clean-room rebuild; floating pill navigation over dark gold.
import { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
export type AvelionNavbarProps = { brand?: string; ctaLabel?: string };
const SANS = "'IBM Plex Sans', Arial, Helvetica, sans-serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const LINKS = ["Collections", "Science", "About", "News & Events"];
export default function AvelionNavbar({ brand = "AVELION", ctaLabel = "Let's talk" }: AvelionNavbarProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  return (
    <header className="bg-[#0D0906] px-5 py-5 text-[#F5F4F1] sm:px-8 lg:px-12" style={{ fontFamily: SANS }}>
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-2 rounded-full border border-[#C9A44D]/40 px-5 py-3">
          <span className="text-[20px] font-bold leading-none text-[#E8C874]">A</span>
          <span style={{ fontFamily: MONO }} className="text-[13px] tracking-[0.35em] text-[#F3DFA2]">{brand}</span>
        </a>
        <nav className="hidden items-center gap-1 rounded-full border border-[#F5F4F1]/15 bg-[#181109] p-1.5 lg:flex">
          {LINKS.map((l, i) => (
            <button key={l} onClick={() => setActive(i)} style={{ fontFamily: MONO }} className={"flex items-center gap-1 rounded-full px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] transition " + (active === i ? "bg-[#C9A44D] text-[#0D0906]" : "text-[#F5F4F1]/80 hover:text-[#E8C874]")}>
              {l}{i === 0 && <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="#" className="hidden items-center gap-6 rounded-full bg-[#E8C874] py-3 pl-6 pr-4 text-[15px] font-medium text-[#0D0906] transition hover:bg-[#F3DFA2] sm:flex">{ctaLabel}<ArrowUpRight className="h-4 w-4" /></a>
          <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-full border border-[#F5F4F1]/20 lg:hidden">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>
      </div>
      {open && (
        <nav className="mx-auto mt-4 grid max-w-[1440px] gap-1 rounded-3xl border border-[#F5F4F1]/10 bg-[#181109] p-3 lg:hidden">
          {LINKS.map((l, i) => <button key={l} onClick={() => { setActive(i); setOpen(false); }} className="flex items-center justify-between rounded-2xl px-4 py-3 text-left text-[18px] hover:bg-[#21170E]">{l}<span style={{ fontFamily: MONO }} className="text-[11px] text-[#C9A44D]">0{i + 1}</span></button>)}
        </nav>
      )}
    </header>
  );
}
