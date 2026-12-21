// Manifesto — rebuild bersih (clean room) dari section gelap Baseline Studio; teks placeholder.
// Latar #131313, paragraf besar kata-per-kata opacity bertingkat, aksen serif italic, label mono.

import { useState } from "react";
import { ArrowDown } from "lucide-react";

export type BaselineManifestoProps = {
  label?: string;
  indexLabel?: string;
  text?: string;
  footnote?: string;
};

const FONT = "'Geist', system-ui, sans-serif";
const SERIF = "'Hedvig Letters Serif', 'Averia Serif Libre', Georgia, serif";
const MONO = "'Geist Mono', ui-monospace, monospace";

export default function BaselineManifesto({
  label = "(What we believe)",
  indexLabel = "02 / Manifesto",
  text = "Most companies do not have a design problem. They have a *clarity* problem — a good product described in a way nobody remembers. We strip the noise, keep the *signal,* and build the brand and website around it.",
  footnote = "Strategy first. Decoration last. Every pixel earns its place.",
}: BaselineManifestoProps) {
  const [lit, setLit] = useState(false);
  const words = text.split(" ");
  return (
    <section
      style={{ fontFamily: FONT }}
      className="bg-[#131313] text-white"
      onMouseEnter={() => setLit(true)}
      onMouseLeave={() => setLit(false)}
    >
      <div className="mx-auto max-w-[1440px] border-x border-white/10 px-5 py-16 md:px-8 md:py-24">
        <div className="flex items-center justify-between border-b border-white/10 pb-4" style={{ fontFamily: MONO }}>
          <span className="text-[10px] uppercase tracking-[0.18em] text-white/50">{label}</span>
          <span className="text-[10px] uppercase tracking-[0.18em] text-white/50">{indexLabel}</span>
        </div>

        <p className="mt-12 max-w-[1020px] text-[30px] font-medium leading-[1.18] tracking-[-0.02em] sm:text-[42px] lg:text-[56px]">
          {words.map((word, i) => {
            const accent = word.startsWith("*");
            const clean = word.replace(/\*/g, "");
            // opacity naik bertahap mengikuti urutan kata; hover menyalakan semuanya
            const base = 0.28 + (i / Math.max(words.length - 1, 1)) * 0.72;
            return (
              <span
                key={i}
                className="transition-opacity duration-500"
                style={{
                  opacity: lit || accent ? 1 : base,
                  fontFamily: accent ? SERIF : undefined,
                  fontStyle: accent ? "italic" : undefined,
                  fontWeight: accent ? 400 : undefined,
                }}
              >
                {clean}
                {i < words.length - 1 ? " " : ""}
              </span>
            );
          })}
        </p>

        <div className="mt-14 flex flex-wrap items-end justify-between gap-6 border-t border-white/10 pt-5">
          <p className="max-w-[380px] text-[13px] leading-relaxed text-white/55">{footnote}</p>
          <span className="flex items-center gap-2 text-[12px] text-white/55">
            <span aria-hidden className="h-[11px] w-[22px] bg-white" />
            Baseline Studio
            <ArrowDown className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </section>
  );
}
