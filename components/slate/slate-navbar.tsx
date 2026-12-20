// Navbar — rebuild bersih (clean room) dari navbar Slate; teks placeholder, tanpa aset asli.
// Bar offwhite: logo mark hijau + SLATE kiri, nav pill abu di tengah, CTA pill forest kanan.

import { useState } from "react";
import { Menu, X } from "lucide-react";

export type SlateNavbarProps = {
  brand?: string;
  links?: string[];
  activeLink?: string;
  loginLabel?: string;
  ctaLabel?: string;
};

const FONT = "'Outfit', system-ui, sans-serif";

function LogoMark() {
  return (
    <svg aria-hidden viewBox="0 0 28 28" className="h-7 w-7 shrink-0">
      <path d="M6 22 14 6h4.4L10.4 22Z" fill="#00B72B" />
      <path d="M13.4 22 21.4 6h4.4L17.8 22Z" fill="#00B72B" opacity="0.55" />
      <path d="M2 22 6.6 12.8 9 17.6 6.8 22Z" fill="#0D2E30" />
    </svg>
  );
}

export default function SlateNavbar({
  brand = "SLATE",
  links = ["Product", "Solutions", "Customers", "Resources", "Pricing"],
  activeLink = "Product",
  loginLabel = "Log in",
  ctaLabel = "Start for free",
}: SlateNavbarProps) {
  const [active, setActive] = useState(activeLink);
  const [open, setOpen] = useState(false);

  return (
    <header style={{ fontFamily: FONT }} className="bg-[#F5F5F4] text-[#0D2E30]">
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-4 px-5 md:px-8">
        <a href="#" className="flex items-center gap-2.5" aria-label={brand}>
          <LogoMark />
          <span className="text-[19px] font-extrabold tracking-[0.32em]">{brand}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 rounded-full bg-[#E9E9E7] p-1.5 lg:flex">
          {links.map((link) => (
            <button
              key={link}
              type="button"
              onClick={() => setActive(link)}
              className={`rounded-full px-5 py-2 text-[15px] font-medium transition ${
                active === link ? "bg-white shadow-sm" : "text-[#0D2E30]/70 hover:text-[#0D2E30]"
              }`}
            >
              {link}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a href="#" className="hidden px-3 py-2 text-[15px] font-medium hover:underline sm:block">
            {loginLabel}
          </a>
          <a
            href="#"
            className="hidden rounded-full bg-[#0D2E30] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-[#00B72B] sm:block"
          >
            {ctaLabel}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle menu"
            className="grid h-11 w-11 place-items-center rounded-full bg-[#E9E9E7] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="border-t border-[#0D2E30]/10 px-5 pb-6 pt-3 lg:hidden">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link}>
                <button
                  type="button"
                  onClick={() => {
                    setActive(link);
                    setOpen(false);
                  }}
                  className={`w-full rounded-2xl px-4 py-3 text-left text-[17px] font-medium ${
                    active === link ? "bg-white" : "text-[#0D2E30]/70"
                  }`}
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-3">
            <a href="#" className="flex-1 rounded-full bg-[#E9E9E7] px-6 py-3 text-center font-semibold">
              {loginLabel}
            </a>
            <a href="#" className="flex-1 rounded-full bg-[#0D2E30] px-6 py-3 text-center font-semibold text-white">
              {ctaLabel}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
