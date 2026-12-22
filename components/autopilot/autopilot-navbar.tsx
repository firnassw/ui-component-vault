// Navbar — clean-room rebuild of the Autopilot launch navbar; placeholder text, no original assets.
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

export interface AutopilotNavbarProps {
  wordmark?: string;
  note?: string;
  ctaLabel?: string;
  links?: string[];
}

const FONT = "'FK Grotesk', Inter, Helvetica, Arial, sans-serif";

export default function AutopilotNavbar({
  wordmark = "Autopilot",
  note = "Visuals are illustrative only",
  ctaLabel = "Launch a Fund",
  links = ["Hall of Fame", "Monetization", "News", "FAQ", "Careers", "Contact", "X / Twitter"],
}: AutopilotNavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header style={{ fontFamily: FONT }} className="relative bg-[#0D0D0D] px-4 py-4 text-[#F1F2F3] md:px-10 md:py-5">
      <div className="flex items-center gap-3">
        <a href="#" className="flex items-center gap-2.5" aria-label={wordmark}>
          <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full border border-[#222222] bg-[#141414]">
            <span className="h-3.5 w-3.5 rounded-full border-2 border-[#F1F2F3] border-t-transparent" />
          </span>
          <span className="hidden text-[20px] font-medium tracking-tight sm:block">{wordmark}</span>
        </a>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="inline-flex items-center gap-2 rounded-full border border-[#222222] bg-[#141414] px-4 py-2 text-[13px] font-medium transition hover:border-[#F1F2F3]"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          Menu
        </button>
        <p className="ml-auto hidden text-[11px] uppercase tracking-[0.14em] text-[#DCDDE0] lg:block">{note}</p>
        <a href="#" className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#F1F2F3] px-5 py-2.5 text-[13px] font-medium text-[#0D0D0D] transition hover:bg-white lg:ml-0">
          {ctaLabel} <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      {open && (
        <nav className="absolute inset-x-4 top-[calc(100%-4px)] z-20 rounded-[24px] border border-[#222222] bg-[#141414]/95 p-3 shadow-2xl backdrop-blur md:inset-x-10 md:max-w-[420px]">
          {links.map((link) => (
            <a key={link} href="#" onClick={() => setOpen(false)} className="group flex items-center justify-between rounded-2xl px-4 py-3 text-[20px] font-medium tracking-tight transition hover:bg-[#151515]">
              {link}
              <ArrowUpRight className="h-5 w-5 text-[#DCDDE0] opacity-0 transition group-hover:opacity-100" />
            </a>
          ))}
          <p className="px-4 pb-2 pt-3 text-[11px] uppercase tracking-[0.14em] text-[#DCDDE0]">{note}</p>
        </nav>
      )}
    </header>
  );
}
