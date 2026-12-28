import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

interface LightNavbarProps { brand?: string; contactLabel?: string; }

const LINKS = ["Vision", "Research", "Forms", "People", "Careers"];

export default function LightNavbar({ brand = "LightOrigins", contactLabel = "Contact us" }: LightNavbarProps) {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<"En" | "中文">("En");
  return (
    <header style={{ fontFamily: "'Geist','Helvetica Neue',Arial,sans-serif" }} className="relative bg-[#E3E2E0] text-[#101214]">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 border-b border-[#C9C3C8] px-4 md:px-6">
        <a href="#" className="flex items-center gap-2 text-[18px] font-medium tracking-[-0.02em]">
          <span className="relative grid h-6 w-6 place-items-center rounded-full bg-[#F13426]">
            <span className="block h-[10px] w-[3px] bg-[#E3E2E0]" />
            <span className="absolute block h-[3px] w-[10px] bg-[#E3E2E0]" />
          </span>
          {brand}
        </a>
        <div className="flex items-center gap-3 sm:gap-6">
          <div style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="flex items-center gap-2 text-[12px] uppercase tracking-[0.08em]">
            {(["En", "中文"] as const).map((l) => (
              <button key={l} onClick={() => setLang(l)} className={lang === l ? "text-[#101214] underline underline-offset-4" : "text-[#596375] hover:text-[#101214]"}>{l}</button>
            ))}
          </div>
          <a href="#" className="hidden items-center gap-1 rounded-full bg-[#101214] px-4 py-2 text-[14px] text-[#E3E2E0] transition hover:bg-[#F13426] sm:flex">
            {contactLabel}<ArrowUpRight size={15} />
          </a>
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" className="grid h-10 w-10 place-items-center rounded-full border border-[#C9C3C8] transition hover:border-[#101214]">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="absolute inset-x-0 top-16 z-20 bg-[#151415] px-4 py-10 text-[#E3E2E0] md:px-6">
          <div className="mx-auto max-w-[1440px]">
            <button onClick={() => setOpen(false)} style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="mb-8 flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-[#B8A5B8] hover:text-[#E3E2E0]">
              <X size={14} /> close menu
            </button>
            <ul className="grid gap-1">
              {LINKS.map((link, i) => (
                <li key={link} className="border-t border-[#596375]/40">
                  <a href="#" onClick={() => setOpen(false)} className="group flex items-baseline gap-4 py-3 text-[clamp(32px,6vw,64px)] font-medium leading-none tracking-[-0.03em]">
                    <span style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="text-[12px] text-[#FF9F37]">0{i + 1}</span>
                    <span className="transition group-hover:translate-x-2 group-hover:text-[#F13426]">{link}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
