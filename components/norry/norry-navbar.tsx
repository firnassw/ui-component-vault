// Norry Navbar — clean-room rebuild; cream/oxblood editorial agency header, no original assets.
import { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

export type NorryNavbarProps = {
  brand?: string;
  contactLabel?: string;
  links?: string[];
};

const FONT = "'Overused Grotesk', Arial, Helvetica, sans-serif";
const SERIF = "'Instrument Serif', Georgia, serif";
const EXPERTISES = ["Stratégie & Conseil", "Identité de marque", "Refonte de site web", "Migration", "Visibilité (SEO/GEO)"];
const TECH = ["Webflow", "WordPress", "Sanity CMS", "Prismic CMS"];

export default function NorryNavbar({
  brand = "Norry",
  contactLabel = "Contact",
  links = ["Cas clients", "À propos"],
}: NorryNavbarProps) {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const toggle = (k: string) => setOpen(open === k ? null : k);

  return (
    <header style={{ fontFamily: FONT }} className="relative bg-[#FFF1E9] text-[#210000]">
      <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-12">
        <a href="#" className="flex items-baseline gap-2 text-[34px] font-bold leading-none tracking-[-0.04em] text-[#570000]">
          {brand}<span className="h-2.5 w-2.5 rounded-full bg-[#D6022D]" />
          <span style={{ fontFamily: SERIF }} className="hidden text-[18px] font-normal italic tracking-normal text-[#D6022D] sm:inline">agence</span>
        </a>

        <nav className="hidden items-center gap-2 lg:flex" aria-label="Principal">
          {["Expertises", "Services"].map((label) => (
            <button key={label} onClick={() => toggle(label)} aria-expanded={open === label}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[16px] font-medium transition ${open === label ? "bg-[#570000] text-[#FFF1E9]" : "hover:bg-[#E9C9BC]"}`}>
              {label}<ChevronDown className={`h-4 w-4 transition-transform ${open === label ? "rotate-180" : ""}`} />
            </button>
          ))}
          {links.map((l) => (
            <a key={l} href="#" className="rounded-full px-4 py-2.5 text-[16px] font-medium transition hover:bg-[#E9C9BC]">{l}</a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-[#570000]/25 px-3.5 py-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#570000] md:flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#D6022D]" /> Paris · Châtellerault
          </span>
          <a href="#" className="group hidden items-center gap-2 rounded-full bg-[#D6022D] px-6 py-3 text-[16px] font-semibold text-[#FFFFFF] transition hover:bg-[#570000] sm:flex">
            {contactLabel}<ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <button onClick={() => setMobile(!mobile)} aria-label="Menu" className="flex h-11 w-11 items-center justify-center rounded-full bg-[#570000] text-[#FFF1E9] lg:hidden">
            {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="absolute inset-x-0 top-full z-40 hidden border-y border-[#570000]/15 bg-[#FFFFFF] shadow-[0_24px_60px_rgba(87,0,0,0.18)] lg:block">
          <div className="mx-auto grid max-w-[1440px] grid-cols-3 gap-10 px-12 py-10">
            <div>
              <p className="mb-4 text-[12px] font-bold uppercase tracking-[0.16em] text-[#D6022D]">Expertises</p>
              <ul className="space-y-1">{EXPERTISES.map((e) => (
                <li key={e}><a href="#" className="group flex items-center justify-between rounded-xl px-3 py-2 text-[20px] font-medium tracking-[-0.01em] hover:bg-[#FFF1E9]">{e}<ArrowUpRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" /></a></li>
              ))}</ul>
            </div>
            <div>
              <p className="mb-4 text-[12px] font-bold uppercase tracking-[0.16em] text-[#D6022D]">Technologies</p>
              <div className="flex flex-wrap gap-2">{TECH.map((t) => (
                <a key={t} href="#" className="rounded-full border border-[#570000]/25 px-4 py-2 text-[15px] font-medium transition hover:border-[#570000] hover:bg-[#570000] hover:text-[#FFF1E9]">{t}</a>
              ))}</div>
              <p className="mt-6 max-w-[300px] text-[15px] leading-relaxed text-[#570000]">On choisit l'outil selon votre besoin et votre équipe, pas l'inverse.</p>
            </div>
            <div className="rounded-[24px] bg-[#570000] p-6 text-[#FFF1E9]">
              <p style={{ fontFamily: SERIF }} className="text-[28px] italic leading-tight">Vous ne savez pas de quoi vous avez besoin&nbsp;?</p>
              <p className="mt-3 text-[15px] leading-relaxed text-[#E9C9BC]">On prend le temps d'échanger sur vos objectifs pour vous recommander les meilleures options.</p>
              <a href="#" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#D6022D] px-5 py-2.5 text-[15px] font-semibold text-[#FFFFFF]">En discuter <ArrowUpRight className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
      )}

      {mobile && (
        <nav className="border-t border-[#570000]/15 bg-[#FFF1E9] px-5 pb-8 pt-4 lg:hidden" aria-label="Mobile">
          {["Expertises", "Services", ...links, "Ressources"].map((l, i) => (
            <a key={l} href="#" className="flex items-center justify-between border-b border-[#570000]/10 py-4 text-[28px] font-semibold tracking-[-0.02em] text-[#570000]">
              {l}<span className="text-[13px] font-bold text-[#D6022D]">0{i + 1}</span>
            </a>
          ))}
          <a href="#" className="mt-6 flex items-center justify-center gap-2 rounded-full bg-[#D6022D] px-6 py-4 text-[17px] font-semibold text-[#FFFFFF]">{contactLabel}<ArrowUpRight className="h-5 w-5" /></a>
        </nav>
      )}
    </header>
  );
}
