// Navbar — rebuild bersih (clean room) dari section The Content Architecture; teks placeholder, tanpa aset asli.
// Perkiraan: logo mark diganti div garis diagonal dan strip promo diganti marquee CSS lokal.

import { useState } from "react";
import { Menu, X } from "lucide-react";

export type ContentArchNavbarProps = { links?: string[]; promo?: string; ctaLabel?: string };

export default function ContentArchNavbar({ links = ["FEATURES", "THE REPO", "SHOWCASE", "PRICING", "FAQ", "BLOG"], promo = "PLACEHOLDER PROMO — SAVE ON THE STARTER KIT THIS WEEK · ", ctaLabel = "GET ACCESS" }: ContentArchNavbarProps) {
  const [open, setOpen] = useState(false);
  return (
    <header className="font-tca bg-[#F1EEE4] px-4 pt-5 text-[#1B1B1B]">
      <style>{`@keyframes tca-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
      <nav className="mx-auto flex max-w-3xl items-center justify-between gap-4 rounded-full border border-dotted border-[#8A8578] bg-[#1B1B1B] py-2 pl-5 pr-2 text-[#F1EEE4]">
        <a href="#" aria-label="Home" className="relative h-6 w-6 shrink-0">
          <span className="absolute left-0 top-1/2 h-px w-7 -translate-y-1/2 rotate-[-35deg] bg-[#F1EEE4]" />
          <span className="absolute bottom-0 right-0 h-1.5 w-1.5 rounded-full bg-[#FF7A00]" />
        </a>
        <div className="hidden items-center gap-6 font-mono text-[11px] uppercase tracking-widest md:flex">
          {links.map((l) => (
            <a key={l} href="#" className="inline-flex items-center gap-1.5 hover:text-[#FF7A00]">
              {l}
              {l === "PRICING" && <span className="h-1.5 w-1.5 rounded-full bg-[#FF7A00]" />}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <a href="#" className="hidden rounded-full bg-[#F1EEE4] px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-[#1B1B1B] hover:bg-[#FF7A00] hover:text-[#FFFFFF] sm:block">{ctaLabel}</a>
          <button onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" className="grid h-9 w-9 place-items-center rounded-full border border-dotted border-[#8A8578] md:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="mx-auto mt-2 flex max-w-3xl flex-col gap-1 rounded-md border border-dotted border-[#8A8578] bg-[#1B1B1B] p-4 font-mono text-[11px] uppercase tracking-widest text-[#F1EEE4] md:hidden">
          {links.map((l) => (
            <a key={l} href="#" className="py-2 hover:text-[#FF7A00]">{l}</a>
          ))}
        </div>
      )}
      <div className="mx-auto mt-3 max-w-3xl overflow-hidden rounded-sm border border-dotted border-[#8A8578] bg-[#E4DFD2] py-1.5">
        <div className="flex w-max whitespace-nowrap font-mono text-[11px] uppercase tracking-widest" style={{ animation: "tca-marquee 24s linear infinite" }}>
          <span>{promo.repeat(3)}</span>
          <span>{promo.repeat(3)}</span>
        </div>
      </div>
    </header>
  );
}
