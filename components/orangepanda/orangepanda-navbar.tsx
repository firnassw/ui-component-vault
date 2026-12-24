import { useState } from "react";
import { ArrowUpRight, Menu, PawPrint, X } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Orange Panda — Navbar                                              */
/* Rebuild bersih dari orangepanda.nl (tanpa aset asli).               */
/* Top bar putih: logo abu-abu, link navigasi, tombol Contact us,      */
/* dan tombol Menu dengan animasi huruf-per-huruf; overlay menu        */
/* fullscreen putih dengan link tengah dan tombol Contact hitam 50px.  */
/* ------------------------------------------------------------------ */

export type OrangePandaNavbarProps = {
  /** Label di bawah ikon logo (default "Orange Panda"). */
  logoLabel?: string;
  /** Daftar link navigasi. */
  links?: { label: string; href: string }[];
  /** Label tombol Contact us (default "Contact us"). */
  contactLabel?: string;
  /** Label tombol menu saat tertutup (default "Menu"). */
  menuLabel?: string;
  /** Label tombol menu saat terbuka (default "Close"). */
  closeLabel?: string;
  /** Href tombol Contact us (default "#contact"). */
  contactHref?: string;
};

const DEFAULT_LINKS: { label: string; href: string }[] = [
  { label: "Products", href: "#products" },
  { label: "Where to Buy", href: "#where-to-buy" },
  { label: "About Orange Panda", href: "#about" },
  { label: "Login as retailer", href: "#login" },
];

export default function OrangePandaNavbar({
  logoLabel = "Orange Panda",
  links = DEFAULT_LINKS,
  contactLabel = "Contact us",
  menuLabel = "Menu",
  closeLabel = "Close",
  contactHref = "#contact",
}: OrangePandaNavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="font-orangepanda w-full bg-[#FFFFFF] px-4 text-[#000000] sm:px-5">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-1 whitespace-nowrap">
        {/* Logo */}
        <a
          href="#"
          aria-label="Orange Panda — home"
          className="flex max-w-[80px] flex-col items-center gap-1 rounded-[5px] bg-[#F5F5F5] p-[10px]"
        >
          <PawPrint className="h-14 w-14" strokeWidth={1.5} aria-hidden="true" />
          <span className="text-center text-[12px] leading-tight font-bold">
            {logoLabel}
          </span>
        </a>

        {/* Nav kanan */}
        <nav
          className="hidden items-center gap-4 md:flex lg:gap-6"
          aria-label="Primary"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative text-sm font-medium"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[0.08em] w-0 bg-[#000000] transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:w-full"
              />
            </a>
          ))}
          <a
            href={contactHref}
            className="rounded-[2px] bg-[#FFFFFF] px-[10px] py-[5px] text-sm font-medium"
          >
            {contactLabel}
          </a>
        </nav>

        {/* Tombol Menu: huruf-per-huruf "Menu" ↔ "Close" */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? closeLabel : menuLabel}
          className="flex items-center gap-2 rounded-[4px] px-[10px] py-[5px] text-sm font-medium"
        >
          <span className="block h-[1.4em] overflow-hidden" aria-hidden="true">
            <span
              className="flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]"
              style={{
                transform: open ? "translateY(-50%)" : "translateY(0)",
              }}
            >
              <span className="flex leading-[1.4em]">
                {menuLabel.split("").map((ch, i) => (
                  <span
                    key={`menu-${i}`}
                    className="inline-block"
                    style={{ transitionDelay: `${i * 30}ms` }}
                  >
                    {ch}
                  </span>
                ))}
              </span>
              <span className="flex leading-[1.4em]">
                {closeLabel.split("").map((ch, i) => (
                  <span
                    key={`close-${i}`}
                    className="inline-block"
                    style={{ transitionDelay: `${i * 30}ms` }}
                  >
                    {ch}
                  </span>
                ))}
              </span>
            </span>
          </span>
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Overlay menu fullscreen */}
      <div
        className={`fixed inset-0 z-50 flex h-[100dvh] flex-col bg-[#FFFFFF] pt-16 transition-opacity duration-[400ms] ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav
          className="flex flex-1 flex-col items-center justify-center gap-2.5"
          aria-label="Menu"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className="text-[32px] leading-[1.2] font-bold tracking-[-0.02em] capitalize hover:opacity-60"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex gap-4 px-4 pb-4">
          <a
            href={contactHref}
            tabIndex={open ? 0 : -1}
            className="flex h-[50px] w-full items-center justify-between rounded-[4px] bg-[#000000] p-2 text-[#FFFFFF]"
          >
            <span className="text-sm font-medium">{contactLabel}</span>
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
