// CTA — rebuild bersih (clean room) dari section The Content Architecture; teks placeholder, tanpa aset asli.
// Perkiraan: spiral teks mono diganti cincin SVG textPath kecil, bukan aset situs asli.

import { ArrowRight } from "lucide-react";

export type ContentArchCtaProps = { title?: string; ctaLabel?: string; spiralText?: string };

const RINGS = [36, 58, 80, 102];

export default function ContentArchCta({ title = "Start with structure", ctaLabel = "GET THE KIT", spiralText = "CONTENT · STRUCTURE · SYSTEM · " }: ContentArchCtaProps) {
  return (
    <section className="font-tca bg-[#F1EEE4] px-6 py-28 text-center text-[#1B1B1B] md:py-40">
      <style>{`@keyframes tca-spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        <svg viewBox="0 0 240 240" className="h-56 w-56" style={{ animation: "tca-spin 50s linear infinite" }} aria-hidden="true">
          <defs>
            {RINGS.map((r) => (
              <path key={r} id={`tca-cta-ring-${r}`} d={`M ${120 - r},120 a ${r},${r} 0 1,1 ${r * 2},0 a ${r},${r} 0 1,1 ${-r * 2},0`} fill="none" />
            ))}
          </defs>
          {RINGS.map((r, i) => (
            <text key={r} fill={i % 2 ? "#8A8578" : "#1B1B1B"} fontSize="11" fontFamily="monospace" letterSpacing="2.5">
              <textPath href={`#tca-cta-ring-${r}`}>{spiralText.repeat(3)}</textPath>
            </text>
          ))}
          <circle cx="120" cy="120" r="4" fill="#FF7A00" />
        </svg>
        <h2 className="mt-14 text-5xl font-semibold leading-[0.98] tracking-tight md:text-7xl">{title}</h2>
        <a href="#" className="mt-10 inline-flex items-center gap-3 rounded-md bg-[#1B1B1B] px-7 py-4 font-mono text-[11px] uppercase tracking-widest text-[#F1EEE4] hover:bg-[#FF7A00] hover:text-[#FFFFFF]">
          {ctaLabel} <span className="h-1.5 w-1.5 rounded-full bg-[#FF7A00]" /> <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
