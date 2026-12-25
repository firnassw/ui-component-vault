import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

interface SuryaNavbarProps { brand?: string; links?: string[]; }

export default function SuryaNavbar({ brand = "SURYA ADITYA", links = ["Home", "Projects (15)", "About"] }: SuryaNavbarProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  return (
    <header style={{fontFamily:"'Plakat Grotesk','Arial Narrow',Arial,sans-serif"}} className="bg-[#000000] px-5 py-5 text-[#FFFFFF] sm:px-8">
      <div className="mx-auto flex max-w-[1440px] items-start justify-between gap-6">
        <a href="#" className="text-[15px] font-bold uppercase leading-none tracking-[0.02em]">{brand}<span className="text-[#75FE4F]">.</span></a>
        <p className="hidden max-w-[340px] text-[11px] font-bold uppercase leading-[1.35] lg:block"><span className="mr-2 text-[#FFFFFF]/50">Info:</span>He creates experiences through code and creative technology.</p>
        <nav className="hidden items-center gap-5 text-[12px] font-bold uppercase md:flex">
          <span className="text-[#FFFFFF]/50">Nav.:</span>
          {links.map((l, i) => <button key={l} onClick={() => setActive(i)} className={active === i ? "text-[#75FE4F]" : "hover:text-[#75FE4F]"}>{l}</button>)}
          <span>©2026</span>
        </nav>
        <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="md:hidden">{open ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
      {open && <nav className="mt-8 grid gap-1 border-t border-[#FFFFFF]/20 pt-4 md:hidden">
        {links.map(l => <a key={l} href="#" className="flex items-center justify-between py-3 text-[34px] font-bold uppercase leading-none">{l}<ArrowUpRight className="text-[#75FE4F]" /></a>)}
      </nav>}
    </header>
  );
}
