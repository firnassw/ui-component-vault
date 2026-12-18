// Fine Acts — Navbar: rebuild bersih dari pengukuran layout, nilai adalah aproksimasi terukur, teks placeholder.
import { useState } from "react";
import { Menu, X } from "lucide-react";

export type FineActsNavbarProps = { logo?: string; links?: string[]; ctaLabel?: string };

export default function FineActsNavbar({ logo = "Fine Acts", links = ["Work", "About", "Services", "Journal", "Contact"], ctaLabel = "Start a project" }: FineActsNavbarProps) {
  const [open, setOpen] = useState(false);
  return (
    <header className="font-fineacts bg-[#050505] px-6 py-5 text-[#FFFFFF]">
      <nav className="flex items-center justify-between gap-6">
        <a href="#" className="text-xl font-bold tracking-tight">{logo}</a>
        <div className="hidden flex-1 items-center justify-between px-10 md:flex">
          {links.map((l) => <a key={l} href="#" className="text-sm uppercase tracking-wide hover:text-[#FFB7F5]">{l}</a>)}
        </div>
        <a href="#" className="hidden rounded-full border border-[#FFFFFF] px-4 py-2 text-sm md:block">{ctaLabel}</a>
        <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="md:hidden">{open ? <X size={24} /> : <Menu size={24} />}</button>
      </nav>
      {open && <div className="mt-6 flex flex-col gap-4 md:hidden">{links.map((l) => <a key={l} href="#" className="text-2xl uppercase">{l}</a>)}<a href="#" className="text-sm text-[#FFB7F5]">{ctaLabel}</a></div>}
    </header>
  );
}
