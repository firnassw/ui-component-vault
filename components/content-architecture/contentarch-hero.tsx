// Hero — rebuild bersih (clean room) dari section The Content Architecture; teks placeholder, tanpa aset asli.
// Perkiraan: spiral teks mono diganti cincin SVG textPath berputar lambat, bukan aset situs asli.

import { ArrowDown, ArrowRight } from "lucide-react";

export type ContentArchHeroProps = { eyebrow?: string; titleLines?: string[]; subtitle?: string; primaryLabel?: string; secondaryLabel?: string; scrollLabel?: string; spiralText?: string };

const RINGS = [54, 86, 118, 150, 182, 214];

export default function ContentArchHero({ eyebrow = "A STARTER SYSTEM FOR CONTENT SITES", titleLines = ["Build the", "content layer"], subtitle = "Placeholder paragraph explaining the kit in two calm sentences for editors, developers, and small product teams.", primaryLabel = "GET THE KIT", secondaryLabel = "SEE FEATURES", scrollLabel = "SCROLL TO EXPLORE", spiralText = "CONTENT · STRUCTURE · SYSTEM · " }: ContentArchHeroProps) {
  return (
    <section className="font-tca grid overflow-hidden bg-[#F1EEE4] text-[#1B1B1B] md:grid-cols-2">
      <style>{`@keyframes tca-spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
      <div className="flex min-h-[560px] flex-col justify-between p-6 md:p-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#8A8578]">{eyebrow}</p>
        <div>
          <h1 className="text-6xl font-semibold leading-[0.95] tracking-tight md:text-8xl">
            {titleLines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-[#8A8578]">{subtitle}</p>
          <div className="mt-8 flex flex-wrap items-stretch gap-3">
            <a href="#" className="inline-flex overflow-hidden rounded-md bg-[#1B1B1B] font-mono text-[11px] uppercase tracking-widest text-[#F1EEE4]">
              <span className="flex items-center gap-2 px-5 py-3.5">{primaryLabel} <span className="h-1.5 w-1.5 rounded-full bg-[#FF7A00]" /></span>
              <span className="grid w-11 place-items-center border-l border-dotted border-[#8A8578]"><ArrowRight className="h-4 w-4" /></span>
            </a>
            <a href="#" className="inline-flex items-center rounded-md bg-[#E4DFD2] px-5 py-3.5 font-mono text-[11px] uppercase tracking-widest hover:bg-[#FFFFFF]">{secondaryLabel}</a>
          </div>
        </div>
        <a href="#" className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#8A8578] hover:text-[#1B1B1B]">
          <ArrowDown className="h-3.5 w-3.5" /> {scrollLabel}
        </a>
      </div>
      <div className="relative grid min-h-[420px] place-items-center overflow-hidden bg-[#1B1B1B]">
        <svg viewBox="0 0 480 480" className="h-[460px] w-[460px] max-w-none md:h-[620px] md:w-[620px]" style={{ animation: "tca-spin 70s linear infinite" }} aria-hidden="true">
          <defs>
            {RINGS.map((r) => (
              <path key={r} id={`tca-hero-ring-${r}`} d={`M ${240 - r},240 a ${r},${r} 0 1,1 ${r * 2},0 a ${r},${r} 0 1,1 ${-r * 2},0`} fill="none" />
            ))}
          </defs>
          {RINGS.map((r, i) => (
            <text key={r} fill={i % 2 ? "#8A8578" : "#F1EEE4"} fontSize="13" fontFamily="monospace" letterSpacing="3">
              <textPath href={`#tca-hero-ring-${r}`}>{spiralText.repeat(4)}</textPath>
            </text>
          ))}
          <circle cx="240" cy="240" r="5" fill="#FF7A00" />
        </svg>
      </div>
    </section>
  );
}
