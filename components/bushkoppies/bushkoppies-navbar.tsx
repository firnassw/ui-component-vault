// Navbar — rebuild bersih (clean room) dari bar atas Bushkoppies; teks placeholder, tanpa aset asli.
// Mirip aslinya: wordmark condensed kiri, nav uppercase kecil tengah, indikator ON AIR titik flare kanan.

import { useState } from "react";
import { Menu, X } from "lucide-react";

export type BushkoppiesNavbarProps = {
  wordmark?: string;
  links?: string[];
  onAirLabel?: string;
  dark?: boolean;
};

const FONT = "'Nudge Wide', Helvetica, Arial, sans-serif";
const DISPLAY = "'Nudge', 'Arial Narrow', Impact, sans-serif";

export default function BushkoppiesNavbar({
  wordmark = "Bushkoppies",
  links = ["Home", "Work", "Services", "Contact"],
  onAirLabel = "On air",
  dark = false,
}: BushkoppiesNavbarProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  return (
    <header
      style={{ fontFamily: FONT }}
      className={
        dark
          ? "bg-[#161615] text-[#FFFEE2]"
          : "border-b border-[#161615]/10 bg-[#FFFEE2] text-[#161615]"
      }
    >
      <div className="relative flex items-center justify-between gap-4 px-[clamp(16px,2.4vw,40px)] py-4 sm:py-5">
        <a
          href="#"
          style={{ fontFamily: DISPLAY }}
          className="text-[24px] font-bold uppercase leading-none tracking-[0.02em] sm:text-[30px]"
        >
          {wordmark}
          <span className="text-[#F96D3D]">.</span>
        </a>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex lg:gap-12">
          {links.map((link, i) => (
            <a
              key={link}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActive(i);
              }}
              className={`text-[12px] font-bold uppercase tracking-[0.18em] transition hover:text-[#F96D3D] ${
                active === i ? "text-[#F96D3D]" : ""
              }`}
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] sm:text-[12px]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F96D3D] opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F96D3D]" />
            </span>
            {onAirLabel}
          </span>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className={`grid h-10 w-10 place-items-center rounded-full border md:hidden ${dark ? "border-[#FFFEE2]/30" : "border-[#161615]/30"}`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 px-[clamp(16px,2.4vw,40px)] pb-5 md:hidden">
          {links.map((link, i) => (
            <a
              key={link}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActive(i);
                setOpen(false);
              }}
              style={{ fontFamily: DISPLAY }}
              className={`border-t ${dark ? "border-[#FFFEE2]/10" : "border-[#161615]/10"} py-2 text-[34px] font-bold uppercase leading-none ${
                active === i ? "text-[#F96D3D]" : ""
              }`}
            >
              {link}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
