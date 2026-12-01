import { ArrowUp, ArrowUpRight } from "lucide-react";

export type FooterLink = {
  /** Teks tautan. */
  label: string;
  /** Tujuan tautan. */
  href: string;
};

const DEFAULT_PAGES: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const DEFAULT_SOCIAL: FooterLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/wahid-firnas/" },
  { label: "GitHub", href: "https://github.com/firnassw" },
  { label: "Instagram", href: "https://www.instagram.com/firnassw/" },
];

const DEFAULT_LEGAL: FooterLink[] = [
  { label: "Imprint", href: "/imprint" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

type PortfolioFooterProps = {
  /** Alamat email kontak publik. */
  email?: string;
  /** Label mono di atas email. */
  label?: string;
  /** Kolom tautan halaman. */
  pages?: FooterLink[];
  /** Kolom tautan sosial (dengan ikon panah). */
  social?: FooterLink[];
  /** Kolom tautan legal. */
  legal?: FooterLink[];
  /** Teks copyright di baris bawah. */
  copyright?: string;
  /** Wordmark di kanan bawah. */
  wordmark?: string;
};

const DISPLAY_FONT = "'Bricolage Grotesque', system-ui, sans-serif";
const MONO_FONT = "'JetBrains Mono', ui-monospace, monospace";

/**
 * Footer situs — latar gelap #121212, teks paper #F3F0E7.
 * Email besar, tiga kolom tautan, baris bawah copyright + wordmark.
 */
export default function PortfolioFooter({
  email = "firnaswahid@gmail.com",
  label = "Write to me",
  pages = DEFAULT_PAGES,
  social = DEFAULT_SOCIAL,
  legal = DEFAULT_LEGAL,
  copyright = "© 2026 Wahid Firnas",
  wordmark = "wahid firnas",
}: PortfolioFooterProps) {
  return (
    <footer
      className="w-full bg-[#121212] text-[#F3F0E7]"
      style={{ fontFamily: DISPLAY_FONT, padding: "clamp(16px,3vw,40px)" }}
    >
      {/* Email besar + back to top */}
      <div className="flex flex-wrap items-start justify-between gap-6 border-b border-[rgba(243,240,231,0.16)] pb-10 sm:pb-14">
        <div className="min-w-0">
          <p
            className="text-[11px] font-medium tracking-[0.18em] text-[#8D897E] uppercase sm:text-xs"
            style={{ fontFamily: MONO_FONT }}
          >
            {label}
          </p>
          <a
            href={`mailto:${email}`}
            className="mt-4 block text-[clamp(1.5rem,5.5vw,3.75rem)] leading-[1.05] font-bold tracking-tight break-all transition-colors hover:text-[#FF5B2E]"
          >
            {email}
          </a>
        </div>
        <a
          href="#top"
          className="mt-1 inline-flex shrink-0 items-center gap-2 text-sm font-medium text-[#F3F0E7] transition-colors hover:text-[#FF5B2E]"
        >
          Back to top
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(243,240,231,0.3)]">
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </span>
        </a>
      </div>

      {/* Kolom tautan */}
      <nav
        className="grid grid-cols-2 gap-10 py-10 sm:grid-cols-3 sm:py-14"
        aria-label="Footer"
      >
        <div>
          <p
            className="text-[11px] font-medium tracking-[0.18em] text-[#8D897E] uppercase"
            style={{ fontFamily: MONO_FONT }}
          >
            Pages
          </p>
          <ul className="mt-4 space-y-3">
            {pages.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-base font-medium transition-colors hover:text-[#FF5B2E]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p
            className="text-[11px] font-medium tracking-[0.18em] text-[#8D897E] uppercase"
            style={{ fontFamily: MONO_FONT }}
          >
            Social
          </p>
          <ul className="mt-4 space-y-3">
            {social.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-base font-medium transition-colors hover:text-[#FF5B2E]"
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p
            className="text-[11px] font-medium tracking-[0.18em] text-[#8D897E] uppercase"
            style={{ fontFamily: MONO_FONT }}
          >
            Legal
          </p>
          <ul className="mt-4 space-y-3">
            {legal.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-base font-medium transition-colors hover:text-[#FF5B2E]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Baris bawah */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[rgba(243,240,231,0.16)] pt-6">
        <p className="text-sm text-[#8D897E]">{copyright}</p>
        <p className="text-xl leading-none font-bold tracking-tight lowercase sm:text-2xl">
          {wordmark}
        </p>
      </div>
    </footer>
  );
}
