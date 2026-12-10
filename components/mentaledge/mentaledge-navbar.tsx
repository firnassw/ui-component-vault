import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

/* ------------------------------------------------------------------ */
/* MentalEdge — Navbar                                                */
/* Rebuild bersih dari thementaledgeteam.com (tanpa aset asli).        */
/* Pill navbar mengambang: logo serif + "team" script, tautan tengah,  */
/* CTA script "Get in touch"; 13 tema warna; di mobile jadi tombol     */
/* hamburger yang membuka menu drawer midnight.                        */
/* ------------------------------------------------------------------ */

export type MentalEdgeNavTheme =
  | "cream"
  | "petal"
  | "midnight"
  | "violet"
  | "rose"
  | "forest"
  | "amethyst"
  | "berry"
  | "cornflower"
  | "spruce"
  | "brick"
  | "teal"
  | "plum";

export type MentalEdgeNavLink = { label: string; href: string };

export type MentalEdgeNavbarProps = {
  /** Tema warna pill (default "cream"). */
  theme?: MentalEdgeNavTheme;
  /** Kata pertama wordmark (default "MentalEdge"). */
  logoLabel?: string;
  /** Daftar link navigasi. */
  links?: MentalEdgeNavLink[];
  /** Label tombol CTA (default "Get in touch"). */
  ctaLabel?: string;
  /** Href tombol CTA (default "#contact"). */
  ctaHref?: string;
};

const DEFAULT_LINKS: MentalEdgeNavLink[] = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "FAQS", href: "#faqs" },
];

type NavTheme = {
  bg: string;
  ink: string;
  line: string;
  ctaBg: string;
  ctaInk: string;
};

const THEMES: Record<MentalEdgeNavTheme, NavTheme> = {
  cream: {
    bg: "#f7f3ea",
    ink: "#3f409e",
    line: "rgba(63, 64, 158, 0.1)",
    ctaBg: "#3f409e",
    ctaInk: "#ffffff",
  },
  petal: {
    bg: "#f8e2e5",
    ink: "#3f409e",
    line: "rgba(234, 154, 168, 0.4)",
    ctaBg: "#3f409e",
    ctaInk: "#ffffff",
  },
  midnight: {
    bg: "#23214f",
    ink: "#ffffff",
    line: "rgba(255, 255, 255, 0.08)",
    ctaBg: "#ffffff",
    ctaInk: "#3f409e",
  },
  violet: {
    bg: "#5849b4",
    ink: "#ffffff",
    line: "rgba(255, 255, 255, 0.12)",
    ctaBg: "#ffffff",
    ctaInk: "#3f409e",
  },
  rose: {
    bg: "#f0b2c0",
    ink: "#a5445c",
    line: "rgba(165, 68, 92, 0.15)",
    ctaBg: "#a5445c",
    ctaInk: "#ffffff",
  },
  forest: {
    bg: "#0d302b",
    ink: "#ffffff",
    line: "rgba(255, 255, 255, 0.08)",
    ctaBg: "#ffffff",
    ctaInk: "#123a33",
  },
  amethyst: {
    bg: "#935bbe",
    ink: "#ffffff",
    line: "rgba(255, 255, 255, 0.12)",
    ctaBg: "#ffffff",
    ctaInk: "#935bbe",
  },
  berry: {
    bg: "#a5445c",
    ink: "#ffffff",
    line: "rgba(255, 255, 255, 0.12)",
    ctaBg: "#ffffff",
    ctaInk: "#a5445c",
  },
  cornflower: {
    bg: "#3962a4",
    ink: "#ffffff",
    line: "rgba(255, 255, 255, 0.12)",
    ctaBg: "#ffffff",
    ctaInk: "#3962a4",
  },
  spruce: {
    bg: "#245048",
    ink: "#ffffff",
    line: "rgba(255, 255, 255, 0.12)",
    ctaBg: "#ffffff",
    ctaInk: "#245048",
  },
  brick: {
    bg: "#a8413e",
    ink: "#ffffff",
    line: "rgba(255, 255, 255, 0.12)",
    ctaBg: "#ffffff",
    ctaInk: "#a8413e",
  },
  teal: {
    bg: "#1b618c",
    ink: "#ffffff",
    line: "rgba(255, 255, 255, 0.12)",
    ctaBg: "#ffffff",
    ctaInk: "#1b618c",
  },
  plum: {
    bg: "#6d406d",
    ink: "#ffffff",
    line: "rgba(255, 255, 255, 0.12)",
    ctaBg: "#ffffff",
    ctaInk: "#6d406d",
  },
};

export default function MentalEdgeNavbar({
  theme = "cream",
  logoLabel = "MentalEdge",
  links = DEFAULT_LINKS,
  ctaLabel = "Get in touch",
  ctaHref = "#contact",
}: MentalEdgeNavbarProps) {
  const [open, setOpen] = useState(false);
  const t = THEMES[theme];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open ]);

  return (
    <div className="w-full px-[clamp(12px,2.4vw,28px)] pt-[14px] max-md:pt-2">
      {/* Pill mengambang (di situs: fixed; di vault: sticky agar aman di preview) */}
      <header
        className="sticky top-[14px] z-50 mx-auto grid w-full max-w-[1720px] grid-cols-[1fr_auto] items-center rounded-full border py-[14px] pr-[14px] pl-[clamp(28px,2.6vw,44px)] shadow-[0_12px_32px_rgba(15,10,40,0.16),inset_0_1px_0_rgba(255,255,255,0.06)] md:grid-cols-[1fr_auto_1fr] max-md:top-2"
        style={{
          background: `color-mix(in srgb, ${t.bg} 96%, transparent)`,
          borderColor: t.line,
          color: t.ink,
        }}
      >
        {/* Logo: serif + "team" script */}
        <a
          href="#"
          aria-label={`${logoLabel} — home`}
          className="justify-self-start text-[21px] leading-none font-medium tracking-[-0.02em] whitespace-nowrap md:text-[27px]"
        >
          <span className="font-mentaledge-serif">{logoLabel}</span>{" "}
          <span className="font-mentaledge-script inline-block">team</span>
        </a>

        {/* Tautan tengah */}
        <nav
          className="hidden items-center gap-[clamp(28px,4.4vw,64px)] text-[17px] md:flex"
          aria-label="Primary"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="inline-block opacity-[0.92] transition-all duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.08] hover:opacity-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA script */}
        <a
          href={ctaHref}
          className="font-mentaledge-script hidden items-center gap-2 rounded-full px-7 py-[15px] text-[clamp(24px,1.85vw,29px)] leading-none tracking-[-0.04em] transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.06] md:inline-flex md:justify-self-end"
          style={{
            backgroundColor: t.ctaBg,
            color: t.ctaInk,
            WebkitTextStroke: "0.6px currentColor",
          }}
        >
          {ctaLabel}
          <ArrowUpRight
            className="h-[1.05em] w-[1.05em]"
            aria-hidden="true"
          />
        </a>

        {/* Tombol menu (mobile) */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-label="Buka menu"
          className="grid h-11 w-11 place-items-center rounded-full md:hidden"
          style={{ backgroundColor: t.ctaBg, color: t.ctaInk }}
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </header>

      {/* Menu drawer (mobile) */}
      <div
        className={`fixed inset-0 z-[60] ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-[rgba(20,18,50,0.5)] transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
        <div
          className={`absolute inset-[clamp(12px,2.4vw,28px)] flex flex-col overflow-y-auto rounded-[36px] p-4 px-5 pb-6 text-[#ffffff] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            open ? "scale-100 opacity-100" : "scale-[0.97] opacity-0"
          }`}
          style={{
            background:
              "radial-gradient(ellipse 90% 50% at 100% 0%, rgba(147, 91, 190, 0.45), transparent 70%), #23214f",
          }}
          role="dialog"
          aria-label="Menu"
        >
          <div className="flex min-h-12 items-center justify-between">
            <span className="font-mentaledge-serif text-[22px] leading-none font-medium tracking-[-0.02em] whitespace-nowrap">
              {logoLabel}{" "}
              <span className="font-mentaledge-script">team</span>
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup menu"
              className="grid h-12 w-12 place-items-center rounded-[6px] bg-[rgba(255,255,255,0.12)] text-[#ffffff]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="mt-auto" aria-label="Menu">
            <ul className="flex flex-col py-10 pb-7">
              {links.map((link) => (
                <li
                  key={link.label}
                  className="border-b border-[rgba(255,255,255,0.12)]"
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    tabIndex={open ? 0 : -1}
                    className="font-mentaledge-serif flex items-center justify-between py-[18px] text-[48px] leading-none font-medium tracking-[-0.01em]"
                  >
                    {link.label}
                    <ArrowUpRight
                      className="h-[26px] w-[26px] opacity-50"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={ctaHref}
            tabIndex={open ? 0 : -1}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#ffffff] px-6 py-[18px] text-[17px] font-semibold text-[#3f409e]"
          >
            {ctaLabel}
            <ArrowUpRight className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
