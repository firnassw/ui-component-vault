// Norry Hero — clean-room rebuild; giant grotesk headline with serif italic accents on cream.
import { useState } from "react";
import { ArrowDown, ArrowUpRight, Award, Play, Sparkles } from "lucide-react";

export type NorryHeroProps = {
  badge?: string;
  ctaLabel?: string;
  secondaryLabel?: string;
};

const FONT = "'Overused Grotesk', Arial, Helvetica, sans-serif";
const SERIF = "'Instrument Serif', Georgia, serif";

export default function NorryHero({
  badge = "Premium Partner Webflow",
  ctaLabel = "Voir nos cas clients",
  secondaryLabel = "Prendre RDV",
}: NorryHeroProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <section style={{ fontFamily: FONT }} className="overflow-hidden bg-[#FFF1E9] text-[#210000]">
      <div className="mx-auto max-w-[1440px] px-5 pb-14 pt-10 sm:px-8 lg:px-12 lg:pb-20 lg:pt-16">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#570000] px-4 py-2 text-[13px] font-bold uppercase tracking-[0.1em] text-[#FFF1E9]">
            <Award className="h-4 w-4 text-[#E9C9BC]" /> {badge}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#570000]/30 px-4 py-2 text-[13px] font-bold uppercase tracking-[0.1em] text-[#570000]">
            <Sparkles className="h-4 w-4 text-[#D6022D]" /> 4 mentions Awwwards
          </span>
          <span className="text-[14px] font-medium text-[#570000]">Paris · Châtellerault</span>
        </div>

        <h1 className="mt-8 max-w-[1240px] text-[clamp(44px,8.2vw,118px)] font-bold leading-[0.98] tracking-[-0.035em] text-[#570000]">
          l'agence{" "}
          <span style={{ fontFamily: SERIF }} className="font-normal italic tracking-normal text-[#D6022D]">brand &amp; web</span>{" "}
          des entreprises qui ont{" "}
          <span style={{ fontFamily: SERIF }} className="font-normal italic tracking-normal">grandi plus vite</span>{" "}
          que leur image
          <span className="text-[#D6022D]">.</span>
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="max-w-[520px] text-[19px] leading-[1.55] text-[#210000]">
              Norry est une agence <strong className="font-semibold text-[#570000]">brand et web</strong> à Paris et
              Châtellerault. Nous aidons les PME et scale-ups à aligner leur image sur leur croissance&nbsp;:
              stratégie, marque, site Webflow, visibilité dans Google et les IA.{" "}
              <span style={{ fontFamily: SERIF }} className="text-[22px] italic text-[#D6022D]">Une seule équipe</span>,
              de l'immersion au pilotage.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#" className="group inline-flex items-center gap-2 rounded-full bg-[#D6022D] px-7 py-4 text-[16px] font-semibold text-[#FFFFFF] transition hover:bg-[#570000]">
                {ctaLabel}<ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href="#" className="inline-flex items-center gap-2 rounded-full border-2 border-[#570000] px-7 py-[14px] text-[16px] font-semibold text-[#570000] transition hover:bg-[#570000] hover:text-[#FFF1E9]">
                {secondaryLabel}
              </a>
            </div>
            <div className="mt-10 flex items-center gap-8 border-t border-[#570000]/15 pt-6">
              {[["+150", "projets depuis 2022"], ["4", "mentions Awwwards"], ["1", "équipe, zéro passation"]].map(([n, l]) => (
                <div key={l}>
                  <p className="text-[32px] font-bold leading-none tracking-[-0.03em] text-[#570000]">{n}</p>
                  <p className="mt-1.5 max-w-[120px] text-[13px] leading-snug text-[#570000]">{l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <div className="relative min-h-[380px] overflow-hidden rounded-[28px] sm:min-h-[460px]"
              style={{ background: "linear-gradient(135deg,#570000 0%,#D6022D 58%,#E9C9BC 130%)" }}>
              <div aria-hidden className="absolute -right-16 -top-16 h-72 w-72 rounded-full border-[28px] border-[#FFF1E9]/25" />
              <div aria-hidden className="absolute bottom-24 left-8 hidden rotate-[-4deg] rounded-[18px] bg-[#FFF1E9] p-5 shadow-[0_24px_50px_rgba(33,0,0,0.35)] sm:block">
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#D6022D]">Dernier projet</p>
                <p className="mt-2 text-[26px] font-bold leading-tight tracking-[-0.02em] text-[#570000]">Une marque<br />au niveau<span className="text-[#D6022D]">.</span></p>
                <div className="mt-4 space-y-2">
                  <span className="block h-2 w-40 rounded-full bg-[#E9C9BC]" />
                  <span className="block h-2 w-28 rounded-full bg-[#E9C9BC]" />
                </div>
              </div>
              <p aria-hidden style={{ fontFamily: SERIF }} className="absolute right-6 top-6 rotate-3 text-[clamp(34px,4vw,54px)] italic leading-none text-[#FFF1E9]">think · build · run</p>
              <button onClick={() => setPlaying(!playing)} aria-label="Play Showreel"
                className="group absolute bottom-6 left-6 flex items-center gap-3 rounded-full bg-[#FFF1E9] py-2 pl-2 pr-6 text-[15px] font-semibold text-[#570000] transition hover:bg-[#FFFFFF] sm:left-auto sm:right-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D6022D] text-[#FFFFFF]">
                  <Play className={`h-5 w-5 fill-current transition-transform ${playing ? "scale-75" : "group-hover:scale-110"}`} />
                </span>
                {playing ? "Showreel en lecture…" : "Play Showreel"}
              </button>
            </div>
            <div className="mt-4 flex items-center justify-between text-[13px] font-semibold uppercase tracking-[0.12em] text-[#570000]">
              <span>Stratégie — Marque — Site — SEO/GEO</span>
              <span className="inline-flex items-center gap-1.5 text-[#D6022D]">Scroll <ArrowDown className="h-4 w-4 animate-bounce" /></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
