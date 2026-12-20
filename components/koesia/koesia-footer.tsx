// Footer — rebuild bersih (clean room) dari footer Koèsia; teks placeholder.
// Wordmark gading raksasa di fondo tinta, alamat, lingua, legal dan Instagram.

import { ArrowUpRight, AtSign } from "lucide-react";

export type KoesiaFooterProps = {
  brand?: string;
  address?: string;
  legal?: string[];
  languages?: string[];
};

export default function KoesiaFooter({
  brand = "koèsia",
  address = "Via delle Forme 10A/12, 35010 Cadoneghe (PD)",
  legal = ["Cookie policy", "Privacy policy"],
  languages = ["IT", "EN"],
}: KoesiaFooterProps) {
  return (
    <footer className="overflow-hidden bg-[#32322E] text-[#FAF5EB]" style={{ fontFamily: "'Mundial', 'Saans', system-ui, sans-serif" }}>
      <div className="mx-auto max-w-[1440px] px-5 pb-8 pt-16 md:px-10 md:pt-20">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B6AD9E]">Sede</p>
            <p className="mt-3 max-w-[300px] text-lg leading-snug">{address}</p>
          </div>
          <nav className="flex gap-10 font-mono text-[11px] uppercase tracking-[0.22em]">
            {["Essenza", "Collezioni", "Contatti"].map((link) => (
              <a key={link} href="#" className="transition hover:text-[#B6AD9E]">{link}</a>
            ))}
          </nav>
          <a href="#" className="inline-flex items-center gap-2 rounded-full border border-[#FAF5EB]/40 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] transition hover:bg-[#FAF5EB] hover:text-[#32322E]">
            <AtSign className="h-4 w-4" /> Instagram<ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <p aria-hidden className="mt-14 select-none text-center text-[24vw] font-medium lowercase leading-[0.82] tracking-tight text-[#FAF5EB]/95 md:text-[300px]">{brand}</p>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-[#FAF5EB]/20 pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#B8B3AB]">
          <span>© 2026 {brand}</span>
          <span className="flex gap-3">
            {languages.map((code, i) => (
              <a key={code} href="#" className={i === 0 ? "text-[#FAF5EB] underline underline-offset-4" : "transition hover:text-[#FAF5EB]"}>{code}</a>
            ))}
          </span>
          <span className="flex gap-6">
            {legal.map((item) => <a key={item} href="#" className="transition hover:text-[#FAF5EB]">{item}</a>)}
          </span>
        </div>
      </div>
    </footer>
  );
}
