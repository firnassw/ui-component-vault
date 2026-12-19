// Navbar — rebuild bersih (clean room) dari section Dwell; teks placeholder, tanpa aset asli.
// Wordmark serif kecil kiri, tautan mono kapital kanan, tombol menu bundar membuka panel.

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

export type DwellNavbarProps = { wordmark?: string; links?: string[]; menuLinks?: string[] };

const SERIF = "Georgia, 'Times New Roman', serif";

export default function DwellNavbar({
  wordmark = "dwell",
  links = ["Build your home", "How it works"],
  menuLinks = ["Our story", "Why Dwell", "How it works", "FAQs", "For trades", "Register"],
}: DwellNavbarProps) {
  const [open, setOpen] = useState(false);
  return (
    <header className="relative bg-[#373710] text-[#F5F4ED]">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-10">
        <a href="#" style={{ fontFamily: SERIF }} className="text-[28px] leading-none tracking-tight text-[#AAD1EE]">
          {wordmark}
          <span className="text-[#F5F4ED]">.</span>
        </a>
        <nav className="flex items-center gap-6 md:gap-9">
          {links.map((link) => (
            <a key={link} href="#" className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-[#D1E5F4] transition hover:text-[#F5F4ED] sm:block">
              {link}
            </a>
          ))}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full border border-[#AAD1EE]/50 text-[#AAD1EE] transition hover:bg-[#AAD1EE] hover:text-[#161605]"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>
      {open && (
        <nav className="border-t border-[#F5F4ED]/15 px-5 pb-8 pt-4 md:px-10">
          <ul className="mx-auto max-w-[1440px]">
            {menuLinks.map((link) => (
              <li key={link} className="border-b border-[#F5F4ED]/10">
                <a href="#" className="group flex items-center justify-between py-3">
                  <span style={{ fontFamily: SERIF }} className="text-3xl lowercase tracking-tight transition group-hover:text-[#AAD1EE] md:text-4xl">
                    {link}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-[#5D5D49] transition group-hover:text-[#AAD1EE]" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-5 flex max-w-[1440px] gap-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#DAD9D2]">
            <span>Follow us</span>
            <a href="#" className="hover:text-[#F5F4ED]">LinkedIn</a>
            <a href="#" className="hover:text-[#F5F4ED]">Instagram</a>
          </p>
        </nav>
      )}
    </header>
  );
}
