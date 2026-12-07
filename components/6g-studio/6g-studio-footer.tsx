import { useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";

/* ------------------------------------------------------------------ */
/* 6G Studio — Footer                                                 */
/* Rebuild bersih dari 6g-studio.com (tanpa aset asli). Footer        */
/* hitam: email raksasa yang berubah pink #FF295E saat hover, tombol   */
/* WhatsApp, bar bawah dengan © 6GSTUDIO, tautan navigasi, dan         */
/* worlds-switch Paris / Seoul.                                       */
/* ------------------------------------------------------------------ */

export type SixGFooterLink = {
  label: string;
  href: string;
};

export type SixGStudioFooterProps = {
  /** Alamat email kontak. */
  email?: string;
  /** Handle Instagram. */
  instagram?: string;
  /** Handle X. */
  xHandle?: string;
  /** Nomor telepon. */
  phone?: string;
  /** Tahun copyright. */
  year?: string;
  /** Tautan navigasi bawah. */
  links?: SixGFooterLink[];
};

const DEFAULT_LINKS: SixGFooterLink[] = [
  { label: "Works", href: "#" },
  { label: "About", href: "#" },
  { label: "Clients", href: "#" },
  { label: "Contact", href: "#" },
];

export default function SixGStudioFooter({
  email = "hi@6g-studio.com",
  instagram = "@6g.studio",
  xHandle = "@vdvisuals",
  phone = "+33 7 68 76 05 53",
  year = "2026",
  links = DEFAULT_LINKS,
}: SixGStudioFooterProps) {
  const [world, setWorld] = useState<"Paris" | "Seoul">("Paris");

  return (
    <footer className="w-full bg-[#000000] px-6 pt-16 pb-6 text-white">
      {/* Email raksasa + WhatsApp */}
      <div className="flex flex-wrap items-end justify-between gap-6">
        <a
          href={`mailto:${email}`}
          className="font-6g-display text-[clamp(24px,4vw,48px)] leading-[1.05] font-bold tracking-tight break-all uppercase transition-colors hover:text-[#FF295E]"
        >
          {email}
        </a>
        <a
          href="#"
          onClick={(event) => event.preventDefault()}
          className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-[10px] leading-none tracking-[0.14em] uppercase transition-colors hover:border-[#FF295E] hover:text-[#FF295E]"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          WhatsApp
        </a>
      </div>

      {/* Sosial */}
      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] leading-none tracking-[0.14em] text-[#7F7F7F] uppercase">
        <span>
          Instagram{" "}
          <a
            href="#"
            onClick={(event) => event.preventDefault()}
            className="text-white transition-colors hover:text-[#FF295E]"
          >
            {instagram}
          </a>
        </span>
        <span>
          X{" "}
          <a
            href="#"
            onClick={(event) => event.preventDefault()}
            className="text-white transition-colors hover:text-[#FF295E]"
          >
            {xHandle}
          </a>
        </span>
        <span className="tabular-nums">{phone}</span>
      </div>

      {/* Bar bawah */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
        <p className="text-[10px] leading-none tracking-[0.14em] uppercase">
          © 6GSTUDIO · {year}
        </p>
        <nav
          className="flex items-center gap-6"
          aria-label="Navigasi footer"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(event) => event.preventDefault()}
              className="inline-flex items-center gap-1 text-[10px] leading-none tracking-[0.14em] uppercase transition-colors hover:text-[#FF295E]"
            >
              {link.label}
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          ))}
        </nav>
        <div
          className="flex items-center gap-1 rounded-full border border-white/30 p-1"
          role="group"
          aria-label="Pilih dunia"
        >
          {(["Paris", "Seoul"] as const).map((city) => (
            <button
              key={city}
              type="button"
              aria-pressed={world === city}
              onClick={() => setWorld(city)}
              className={`rounded-full px-3 py-1.5 text-[10px] leading-none tracking-[0.14em] uppercase transition-colors ${
                world === city
                  ? "bg-white font-bold text-[#000000]"
                  : "text-[#7F7F7F] hover:text-white"
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
