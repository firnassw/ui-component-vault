// Loopsii Navbar — clean-room rebuild of the Loopsii top navigation; CSS only, no original assets.

import { useState } from "react";
import { ArrowUpRight, Menu, RefreshCcw, X } from "lucide-react";

export type LoopsiiNavbarProps = {
  brand?: string;
  links?: string[];
  ctaLabel?: string;
  activeLink?: string;
};

const FONT = "Saans, Inter, Helvetica, Arial, sans-serif";
const MONO = "'Geist Mono', ui-monospace, SFMono-Regular, monospace";

export default function LoopsiiNavbar({
  brand = "Loopsii",
  links = ["Why Loopsii", "Features", "Pricing"],
  ctaLabel = "Sign up for free",
  activeLink = "Why Loopsii",
}: LoopsiiNavbarProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(activeLink);

  return (
    <header style={{ fontFamily: FONT }} className="rounded-[28px] bg-[#F6F6F4] px-4 py-4 text-[#1C1C1A] sm:px-6">
      <nav aria-label="Main" className="mx-auto flex max-w-[1120px] items-center justify-between gap-3 rounded-full border border-[#1C1C1A]/10 bg-[#FFFFFF] py-2 pl-3 pr-2 shadow-[0_10px_36px_rgba(28,28,26,0.08)]">
        <a href="#" onClick={(e) => e.preventDefault()} className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-[11px] bg-[#C4F041] text-[#1C1C1A]">
            <RefreshCcw className="h-5 w-5" strokeWidth={2.6} />
          </span>
          <span className="text-[19px] font-semibold tracking-[-0.02em]">{brand}</span>
          <span style={{ fontFamily: MONO }} className="mt-0.5 hidden rounded-full bg-[#E2F298] px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#0F6E57] lg:inline-block">
            for freelancers
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link}>
              <button
                type="button"
                onClick={() => setActive(link)}
                aria-current={active === link ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-[15px] font-medium transition ${active === link ? "bg-[#1C1C1A] text-[#F6F6F4]" : "text-[#73736E] hover:bg-[#E8E8E3] hover:text-[#1C1C1A]"}`}
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <button type="button" className="hidden text-[15px] font-medium text-[#73736E] transition hover:text-[#1C1C1A] sm:block">
            Log in
          </button>
          <button type="button" className="inline-flex items-center gap-1.5 rounded-full bg-[#C4F041] px-4 py-2.5 text-[15px] font-semibold text-[#1C1C1A] transition hover:bg-[#E2F298] sm:px-5">
            {ctaLabel}
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.6} />
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1C1C1A]/10 text-[#1C1C1A] md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto mt-3 max-w-[1120px] rounded-[22px] border border-[#1C1C1A]/10 bg-[#FFFFFF] p-3 shadow-[0_18px_44px_rgba(28,28,26,0.10)] md:hidden">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link}>
                <button
                  type="button"
                  onClick={() => { setActive(link); setOpen(false); }}
                  className={`flex w-full items-center justify-between rounded-[14px] px-4 py-3 text-left text-[16px] font-medium ${active === link ? "bg-[#E2F298] text-[#1C1C1A]" : "text-[#73736E]"}`}
                >
                  {link}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
          <p style={{ fontFamily: MONO }} className="px-4 pb-2 pt-3 text-[11px] uppercase tracking-[0.16em] text-[#9E9E96]">
            One account · all your clients · one workflow
          </p>
        </div>
      )}
    </header>
  );
}
