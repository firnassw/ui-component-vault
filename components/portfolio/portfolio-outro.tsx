import { ArrowUpRight, Asterisk } from "lucide-react";

type PortfolioOutroProps = {
  /** Teks yang diulang di marquee. */
  marqueeText?: string;
  /** Berapa kali teks diulang dalam satu baris. */
  repeats?: number;
  /** Label tombol CTA lingkaran. */
  ctaLabel?: string;
  /** Tujuan tautan CTA. */
  href?: string;
};

const DISPLAY_FONT = "'Bricolage Grotesque', system-ui, sans-serif";

/**
 * Penutup "Let's talk" — marquee satu baris + tombol CTA lingkaran 194px.
 * Latar paper #F3F0E7, tinta #121212.
 */
export default function PortfolioOutro({
  marqueeText = "Let's talk",
  repeats = 5,
  ctaLabel = "Start a project",
  href = "/contact",
}: PortfolioOutroProps) {
  const items = Array.from({ length: repeats }, (_, i) => i);

  return (
    <section
      className="w-full overflow-hidden bg-[#F3F0E7] text-[#121212]"
      style={{ fontFamily: DISPLAY_FONT }}
    >
      {/* Marquee satu baris */}
      <div
        className="flex w-max items-center gap-6 py-8 whitespace-nowrap sm:gap-10 sm:py-12"
        aria-label={marqueeText}
      >
        {items.map((i) => (
          <span key={i} className="flex items-center gap-6 sm:gap-10">
            <span className="text-[clamp(2.5rem,7vw,5.5rem)] leading-none font-bold tracking-tight">
              {marqueeText}
            </span>
            <Asterisk
              className="h-[clamp(2rem,5vw,4rem)] w-[clamp(2rem,5vw,4rem)] shrink-0 text-[#FF5B2E]"
              strokeWidth={2.5}
              aria-hidden="true"
            />
          </span>
        ))}
      </div>

      {/* CTA lingkaran */}
      <div className="flex justify-center pb-16 sm:pb-24">
        <a
          href={href}
          className="group flex h-[160px] w-[160px] flex-col items-center justify-center gap-1 rounded-full bg-[#121212] text-center text-[#F3F0E7] transition-transform duration-300 hover:scale-[1.04] focus-visible:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3A1FFF] sm:h-[194px] sm:w-[194px]"
        >
          <ArrowUpRight
            className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-7 sm:w-7"
            aria-hidden="true"
          />
          <span className="max-w-[120px] text-base leading-tight font-semibold sm:max-w-[140px] sm:text-lg">
            {ctaLabel}
          </span>
        </a>
      </div>
    </section>
  );
}
