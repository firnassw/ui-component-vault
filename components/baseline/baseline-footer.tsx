// Footer + CTA — rebuild bersih (clean room) dari penutup Baseline Studio; teks placeholder.
// CTA besar di panel terang, lalu footer #101010: kolom mono, paragraf Philosophy, logo besar + bar hitam.

import { ArrowUp, ArrowUpRight } from "lucide-react";

export type BaselineFooterColumn = { title: string; links: string[] };

export type BaselineFooterProps = {
  ctaLabel?: string;
  ctaHeading?: string;
  ctaAccent?: string;
  primaryCta?: string;
  secondaryCta?: string;
  columns?: BaselineFooterColumn[];
  philosophyLabel?: string;
  philosophy?: string;
  brandTop?: string;
  brandBottom?: string;
  copyright?: string;
};

const FONT = "'Geist', system-ui, sans-serif";
const SERIF = "'Hedvig Letters Serif', 'Averia Serif Libre', Georgia, serif";
const MONO = "'Geist Mono', ui-monospace, monospace";

export default function BaselineFooter({
  ctaLabel = "(Next step)",
  ctaHeading = "Let's find out what's",
  ctaAccent = "holding you back.",
  primaryCta = "Schedule an intro call",
  secondaryCta = "Send a message",
  columns = [
    { title: "Navigation", links: ["Home", "Services", "Gallery", "Case Studies", "About"] },
    { title: "Socials", links: ["Instagram", "LinkedIn", "Behance", "Dribbble"] },
    { title: "Address", links: ["Studio Street 12", "1000 Example City", "By appointment"] },
    { title: "Legal", links: ["Privacy Policy", "Terms", "Cookies"] },
    { title: "Contact", links: ["hello@example.com", "+00 000 000 000"] },
  ],
  philosophyLabel = "(Philosophy)",
  philosophy = "A brand is not what you say about yourself. It is what people repeat when you leave the room. Our job is to make that sentence short, true and impossible to confuse with anyone else.",
  brandTop = "Baseline",
  brandBottom = "Studio",
  copyright = "© 2026 Baseline Studio. All rights reserved.",
}: BaselineFooterProps) {
  return (
    <footer style={{ fontFamily: FONT }} className="text-[#040404]">
      {/* CTA */}
      <div className="bg-[#CDCDCD]">
        <div className="mx-auto max-w-[1440px] border-x border-[#B8B8B8] px-5 py-16 md:px-8 md:py-24">
          <p style={{ fontFamily: MONO }} className="text-[10px] uppercase tracking-[0.18em] text-[#040404]/60">
            {ctaLabel} — 30 minutes, free
          </p>
          <h2 className="mt-6 max-w-[900px] text-[42px] font-medium leading-[1.0] tracking-[-0.03em] sm:text-[64px] lg:text-[84px]">
            <span className="block text-[#6B6B6B]">{ctaHeading}</span>
            <span className="block text-[#040404]">{ctaAccent}</span>
          </h2>
          <div className="mt-9 flex flex-wrap gap-2">
            <a href="#" className="inline-flex items-center gap-1.5 bg-[#040404] px-5 py-3 text-[14px] font-medium text-white transition hover:bg-[#131313]">
              {primaryCta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="#" className="inline-flex items-center gap-1.5 bg-[#AFAFAF] px-5 py-3 text-[14px] font-medium text-[#040404] transition hover:bg-[#9E9E9E]">
              {secondaryCta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* footer gelap */}
      <div className="bg-[#101010] text-white">
        <div className="mx-auto max-w-[1440px] border-x border-white/10">
          <div className="grid gap-10 px-5 py-14 md:px-8 lg:grid-cols-[1.4fr_2fr] lg:gap-16">
            <div>
              <p style={{ fontFamily: MONO }} className="text-[10px] uppercase tracking-[0.18em] text-white/45">
                {philosophyLabel}
              </p>
              <p className="mt-4 max-w-[440px] text-[17px] leading-relaxed tracking-tight text-white/85">
                {philosophy}
              </p>
              <p style={{ fontFamily: SERIF }} className="mt-6 text-[20px] italic text-white/60">
                Clarity first, decoration last.
              </p>
            </div>

            <nav className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 xl:grid-cols-5">
              {columns.map((column) => (
                <div key={column.title}>
                  <p style={{ fontFamily: MONO }} className="text-[10px] uppercase tracking-[0.18em] text-white/45">
                    ({column.title})
                  </p>
                  <ul className="mt-4 space-y-2">
                    {column.links.map((link) => (
                      <li key={link}>
                        <a href="#" className="text-[13px] leading-snug text-white/75 transition hover:text-white">
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          {/* logo besar + bar hitam (putih di atas gelap) */}
          <div className="border-t border-white/10 px-5 pb-8 pt-10 md:px-8">
            <div className="flex flex-wrap items-end justify-between gap-8">
              <a href="#" className="flex flex-col gap-[6px]">
                {[brandTop, brandBottom].map((word) => (
                  <span key={word} className="flex items-center gap-3 text-[44px] font-semibold leading-none tracking-[-0.02em] sm:text-[64px] lg:text-[80px]">
                    <span aria-hidden className="h-[0.62em] w-[1.15em] shrink-0 bg-white" />
                    {word}
                  </span>
                ))}
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 border border-white/25 px-4 py-2.5 text-[12px] font-medium transition hover:bg-white hover:text-[#101010]"
              >
                Back to top
                <ArrowUp className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5" style={{ fontFamily: MONO }}>
              <span className="text-[10px] uppercase tracking-[0.16em] text-white/45">{copyright}</span>
              <span className="text-[10px] uppercase tracking-[0.16em] text-white/45">(Brand partner for growing companies)</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
