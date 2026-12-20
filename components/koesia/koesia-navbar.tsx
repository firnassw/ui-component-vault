// Navbar — rebuild bersih (clean room) dari header Koèsia; teks placeholder.
// Bar gading tipis: wordmark lowercase kiri, tautan mono uppercase tengah, katalog + bahasa kanan.

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

export type KoesiaNavbarProps = {
  brand?: string;
  links?: string[];
  ctaLabel?: string;
  languages?: string[];
};

export default function KoesiaNavbar({
  brand = "koèsia",
  links = ["Essenza", "Collezioni", "Contatti"],
  ctaLabel = "Richiedi catalogo",
  languages = ["IT", "EN"],
}: KoesiaNavbarProps) {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState(languages[0]);
  return (
    <header className="relative bg-[#FAF5EB] text-[#32322E]" style={{ fontFamily: "'Mundial', 'Saans', system-ui, sans-serif" }}>
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10">
        <a href="#" className="text-[28px] font-medium lowercase leading-none tracking-tight">{brand}</a>
        <nav className="hidden items-center gap-10 font-mono text-[11px] uppercase tracking-[0.22em] md:flex">
          {links.map((link) => (
            <a key={link} href="#" className="transition hover:text-[#725740]">{link}</a>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <div className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] sm:flex">
            {languages.map((code) => (
              <button key={code} onClick={() => setLang(code)} className={lang === code ? "text-[#32322E] underline underline-offset-4" : "text-[#B8B3AB] transition hover:text-[#32322E]"}>{code}</button>
            ))}
          </div>
          <a href="#" className="hidden items-center gap-1.5 rounded-full border border-[#32322E] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition hover:bg-[#32322E] hover:text-[#FAF5EB] md:inline-flex">
            {ctaLabel}<ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full border border-[#B8B3AB] md:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-[#B8B3AB]/50 px-5 py-4 md:hidden">
          {links.map((link) => (
            <a key={link} href="#" className="block py-2 text-2xl lowercase tracking-tight">{link}</a>
          ))}
          <a href="#" className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#32322E] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FAF5EB]">{ctaLabel}<ArrowUpRight className="h-3.5 w-3.5" /></a>
        </nav>
      )}
    </header>
  );
}
