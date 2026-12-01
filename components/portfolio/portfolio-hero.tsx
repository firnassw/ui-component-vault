import { ArrowDown } from "lucide-react";

const DISPLAY_FONT = "'Bricolage Grotesque', system-ui, sans-serif";
const MONO_FONT = "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace";

type PortfolioHeroProps = {
  firstName?: string;
  lastName?: string;
  claim?: string;
  kickerLeft?: string;
  kickerRight?: string;
  scrollLabel?: string;
};

export default function PortfolioHero({
  firstName = "wahid",
  lastName = "firnas",
  claim = "Designing human experiences in code",
  kickerLeft = "Wahid Firnas — Portfolio",
  kickerRight = "UI/UX & Web Development · Yogyakarta, Indonesia",
  scrollLabel = "Scroll",
}: PortfolioHeroProps) {
  return (
    <section className="flex min-h-[600px] w-full flex-col justify-between bg-[#F3F0E7] px-[clamp(16px,3vw,40px)] py-6 sm:min-h-[100svh]">
      <div className="flex items-start justify-between gap-4 text-[11px] font-medium uppercase leading-relaxed tracking-[0.14em] text-[#55524B]">
        <p style={{ fontFamily: MONO_FONT }}>{kickerLeft}</p>
        <p
          className="hidden text-right sm:block"
          style={{ fontFamily: MONO_FONT }}
        >
          {kickerRight}
        </p>
        <p className="sm:hidden" style={{ fontFamily: MONO_FONT }}>
          Yogyakarta, ID
        </p>
      </div>

      <h1
        aria-label="Wahid Firnas — UI/UX & Web Development Portfolio"
        className="select-none text-center font-extrabold text-[#3A1FFF]"
        style={{
          fontFamily: DISPLAY_FONT,
          fontSize: "clamp(110px, 29.5vw, 226px)",
          lineHeight: 0.86,
          letterSpacing: "-0.065em",
        }}
      >
        <span aria-hidden="true" className="block">
          {firstName}
        </span>
        <span aria-hidden="true" className="block">
          {lastName}
        </span>
      </h1>

      <div className="flex items-end justify-between gap-6">
        <p
          className="max-w-[22ch] font-bold leading-[1.05] tracking-tight text-[#121212]"
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: "clamp(26px, 4vw, 52px)",
          }}
        >
          {claim}
        </p>
        <p
          className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#C2390F]"
          style={{ fontFamily: MONO_FONT }}
        >
          {scrollLabel}
          <ArrowDown
            className="h-3.5 w-3.5 animate-bounce"
            aria-hidden="true"
          />
        </p>
      </div>
    </section>
  );
}
