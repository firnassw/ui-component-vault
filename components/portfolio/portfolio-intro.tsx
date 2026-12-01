import { ArrowRight } from "lucide-react";

const DISPLAY_FONT = "'Bricolage Grotesque', system-ui, sans-serif";
const MONO_FONT = "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace";

type PortfolioIntroProps = {
  eyebrow?: string;
  lead?: string;
  body?: string;
  linkLabel?: string;
  linkHref?: string;
};

export default function PortfolioIntro({
  eyebrow = "About Me · 00 / 05",
  lead = "Hi, I'm Wahid —",
  body = "an Information Systems student exploring UI/UX, Web Development, and Business Analysis, turning ideas into solutions step by step.",
  linkLabel = "About Me",
  linkHref = "#",
}: PortfolioIntroProps) {
  return (
    <section className="bg-[#F3F0E7] px-[clamp(16px,3vw,40px)] py-24 sm:py-32 lg:py-40">
      <p
        className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#55524B]"
        style={{ fontFamily: MONO_FONT }}
      >
        {eyebrow}
      </p>

      <p
        className="mt-8 max-w-5xl font-normal leading-[1.35] tracking-[-0.02em]"
        style={{
          fontFamily: DISPLAY_FONT,
          fontSize: "clamp(28px, 4vw, 56px)",
        }}
      >
        <span className="font-bold text-[#121212]">{lead} </span>
        <span className="text-[#55524B]">{body}</span>
      </p>

      <a
        href={linkHref}
        className="group mt-10 inline-flex items-center gap-2 text-base font-bold text-[#121212] underline decoration-[rgba(18,18,18,0.14)] underline-offset-8 transition-colors hover:text-[#3A1FFF] hover:decoration-[#3A1FFF]"
        style={{ fontFamily: DISPLAY_FONT }}
      >
        {linkLabel}
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </a>
    </section>
  );
}
