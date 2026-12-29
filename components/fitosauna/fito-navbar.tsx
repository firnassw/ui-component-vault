import { useState } from "react";
import { ArrowUpRight, Menu, MessageCircle, ShoppingBag, X } from "lucide-react";

export interface FitoNavbarProps {
  brand?: string;
  cartCount?: number;
  ctaLabel?: string;
}

const LINKS = ["MAIN", "PRODUCTS", "SAUNAS", "STEAM GENERATORS", "ESSENTIAL OILS", "ACCESSORIES", "GUIDE", "ABOUT", "FAQ", "BLOG", "CONTACT"];
const LANGS = ["EN", "LV", "RU"] as const;

export default function FitoNavbar({ brand = "FITOSAUNA", cartCount = 0, ctaLabel = "Get a consultation" }: FitoNavbarProps) {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<(typeof LANGS)[number]>("EN");
  const [active, setActive] = useState("SAUNAS");

  return (
    <header className="w-full bg-[#27221A] text-[#FCF6EC]" style={{ fontFamily: "Archivo, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto max-w-[1440px] px-[20px] md:px-[40px]">
        <div className="relative flex h-[72px] items-center justify-between border-b border-[#FCF6EC]/20 md:h-[88px]">
          <div className="flex items-center gap-[20px] md:gap-[36px]">
            <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="flex items-center gap-[10px] text-[12px] font-medium tracking-[0.18em] transition hover:text-[#D7AF96]">
              {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
              <span className="hidden sm:inline">{open ? "CLOSE" : "MENU"}</span>
            </button>
            <div className="hidden items-center gap-[6px] md:flex" aria-label="Language">
              {LANGS.map((l, i) => (
                <span key={l} className="flex items-center gap-[6px]">
                  {i > 0 && <span className="text-[#736A61]">/</span>}
                  <button type="button" onClick={() => setLang(l)} className={`text-[12px] tracking-[0.14em] transition ${lang === l ? "text-[#FCF6EC] underline underline-offset-[6px]" : "text-[#FCF6EC]/50 hover:text-[#FCF6EC]"}`}>{l}</button>
                </span>
              ))}
            </div>
          </div>

          <a href="#" className="absolute left-1/2 -translate-x-1/2 text-[18px] font-medium tracking-[0.42em] md:text-[24px]" style={{ fontFamily: "'Archivo Narrow', Archivo, Helvetica, Arial, sans-serif" }}>
            {brand}
          </a>

          <div className="flex items-center gap-[14px] md:gap-[24px]">
            <button type="button" aria-label="WhatsApp" className="hidden h-[40px] w-[40px] items-center justify-center rounded-full border border-[#FCF6EC]/30 transition hover:border-[#D7AF96] hover:text-[#D7AF96] sm:flex">
              <MessageCircle size={17} strokeWidth={1.5} />
            </button>
            <button type="button" aria-label="Cart" className="relative flex items-center gap-[7px] text-[12px] tracking-[0.14em]">
              <ShoppingBag size={18} strokeWidth={1.5} />
              <span>({cartCount})</span>
            </button>
            <a href="#" className="hidden items-center gap-[8px] rounded-full border border-[#FCF6EC]/50 px-[20px] py-[11px] text-[11px] font-medium uppercase tracking-[0.16em] transition hover:bg-[#FCF6EC] hover:text-[#27221A] lg:flex">
              {ctaLabel}
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className={`grid transition-all duration-500 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
          <nav className="overflow-hidden" aria-hidden={!open}>
            <div className="grid gap-[32px] py-[36px] md:grid-cols-[1fr_320px] md:py-[48px]">
              <ul className="grid gap-x-[48px] sm:grid-cols-2">
                {LINKS.map((link, i) => (
                  <li key={link} className="border-b border-[#FCF6EC]/15">
                    <button type="button" onClick={() => setActive(link)} className={`group flex w-full items-baseline gap-[16px] py-[13px] text-left transition ${active === link ? "text-[#D7AF96]" : "text-[#FCF6EC] hover:text-[#D7AF96]"}`}>
                      <span className="text-[11px] tracking-[0.14em] text-[#736A61]">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-[20px] font-light tracking-[0.06em] md:text-[26px]">{link}</span>
                      <ArrowUpRight size={16} className="ml-auto opacity-0 transition group-hover:opacity-100" strokeWidth={1.5} />
                    </button>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col justify-between gap-[28px] bg-[#161310] p-[28px]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#D7AF96]" style={{ fontFamily: "'Archivo Narrow', Archivo, Helvetica, Arial, sans-serif" }}>Steam therapy at home</p>
                  <p className="mt-[14px] text-[24px] font-light leading-[1.25]">A compact barrel sauna, handcrafted in Latvia.</p>
                  <p className="mt-[12px] text-[14px] leading-[1.6] text-[#FCF6EC]/60">Fits in under one square metre. Warms up in under fifteen minutes.</p>
                </div>
                <div className="flex items-center gap-[6px] md:hidden">
                  {LANGS.map((l) => (
                    <button key={l} type="button" onClick={() => setLang(l)} className={`border px-[12px] py-[7px] text-[12px] tracking-[0.14em] ${lang === l ? "border-[#FCF6EC] bg-[#FCF6EC] text-[#27221A]" : "border-[#FCF6EC]/30 text-[#FCF6EC]/70"}`}>{l}</button>
                  ))}
                </div>
                <a href="#" className="flex items-center justify-between border border-[#FCF6EC]/40 px-[18px] py-[14px] text-[11px] font-medium uppercase tracking-[0.16em] transition hover:bg-[#FCF6EC] hover:text-[#27221A]">
                  {ctaLabel} <ArrowUpRight size={15} strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
