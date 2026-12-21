// Navbar — rebuild bersih (clean room) dari header Baseline Studio; teks placeholder.
// Bar terang hairline: logo dua baris + bar hitam, label partner, nav vertikal bertumpuk kanan.

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

export type BaselineNavbarProps = {
  brandTop?: string;
  brandBottom?: string;
  partnerLabel?: string;
  links?: string[];
  ctaLabel?: string;
};

const FONT = "'Geist', system-ui, sans-serif";
const MONO = "'Geist Mono', ui-monospace, monospace";

export default function BaselineNavbar({
  brandTop = "Baseline",
  brandBottom = "Studio",
  partnerLabel = "(Brand partner for growing companies)",
  links = ["Home", "Services", "Gallery", "Case Studies", "About"],
  ctaLabel = "Let's Talk",
}: BaselineNavbarProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(links[0]);
  return (
    <header style={{ fontFamily: FONT }} className="relative border-b border-[#D9D9D9] bg-[#F6F6F6] text-[#040404]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-[1fr_auto] items-start md:grid-cols-[280px_1fr_auto_auto]">
        {/* logo dua baris, tiap kata didahului bar hitam tebal */}
        <a href="#" className="flex flex-col gap-[3px] px-5 py-4 md:border-r md:border-[#D9D9D9] md:px-6">
          {[brandTop, brandBottom].map((word) => (
            <span key={word} className="flex items-center gap-2 text-[15px] font-semibold leading-none tracking-tight">
              <span aria-hidden className="h-[13px] w-[26px] shrink-0 bg-[#040404]" />
              {word}
            </span>
          ))}
        </a>

        <p className="hidden max-w-[220px] px-6 py-4 text-[12px] leading-snug text-[#6B6B6B] md:block">
          {partnerLabel}
        </p>

        {/* nav vertikal bertumpuk, kecil, rata kanan */}
        <nav className="hidden flex-col items-end gap-[2px] border-l border-[#D9D9D9] px-6 py-4 md:flex">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              onClick={(e) => { e.preventDefault(); setActive(link); }}
              className={`text-[12px] leading-[1.35] transition hover:text-[#040404] ${active === link ? "font-semibold text-[#040404]" : "text-[#6B6B6B]"}`}
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-start gap-3 px-5 py-4 md:border-l md:border-[#D9D9D9] md:px-6">
          <a href="#" className="hidden items-center gap-1 text-[13px] font-medium transition hover:opacity-60 sm:inline-flex">
            {ctaLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            aria-label="Menu"
            onClick={() => setOpen(!open)}
            className="grid h-9 w-9 place-items-center border border-[#D2D2D2] bg-white md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-[#D9D9D9] bg-[#F6F6F6] px-5 py-4 md:hidden">
          <p style={{ fontFamily: MONO }} className="mb-3 text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B]">
            {partnerLabel}
          </p>
          {links.map((link, i) => (
            <a key={link} href="#" className="flex items-baseline gap-3 border-b border-[#D9D9D9] py-2.5 text-[22px] font-medium tracking-tight last:border-0">
              <span style={{ fontFamily: MONO }} className="text-[10px] text-[#6B6B6B]">0{i + 1}</span>
              {link}
            </a>
          ))}
          <a href="#" className="mt-4 inline-flex items-center gap-1.5 bg-[#040404] px-4 py-2.5 text-[13px] font-medium text-white">
            {ctaLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>
      )}
    </header>
  );
}
