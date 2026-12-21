// Hero — rebuild bersih (clean room) dari hero Baseline Studio; teks placeholder, tanpa aset asli.
// Grid editorial hairline dua kolom: kiri abu + tombol persegi + statistik serif, kanan headline raksasa + panel hitam glitch "Aa".

import { ArrowUpRight } from "lucide-react";

export type BaselineHeroStat = { value: string; label: string };

export type BaselineHeroProps = {
  partnerLabel?: string;
  headlineLines?: string[];
  intro?: string;
  primaryCta?: string;
  secondaryCta?: string;
  stats?: BaselineHeroStat[];
  panelMark?: string;
};

const FONT = "'Geist', system-ui, sans-serif";
const SERIF = "'Hedvig Letters Serif', 'Averia Serif Libre', Georgia, serif";
const MONO = "'Geist Mono', ui-monospace, monospace";

// piksel glitch putih di panel hitam — posisi deterministik, murni CSS
const PIXELS = [
  { l: "4%", t: "12%", w: 26, h: 6, o: 0.9 }, { l: "9%", t: "22%", w: 10, h: 10, o: 0.5 },
  { l: "16%", t: "9%", w: 6, h: 18, o: 0.7 }, { l: "22%", t: "30%", w: 34, h: 5, o: 0.35 },
  { l: "30%", t: "16%", w: 8, h: 8, o: 1 }, { l: "38%", t: "38%", w: 18, h: 6, o: 0.45 },
  { l: "6%", t: "52%", w: 14, h: 14, o: 0.6 }, { l: "14%", t: "66%", w: 40, h: 6, o: 0.8 },
  { l: "26%", t: "58%", w: 7, h: 22, o: 0.4 }, { l: "44%", t: "12%", w: 12, h: 12, o: 0.55 },
  { l: "52%", t: "26%", w: 28, h: 5, o: 0.9 }, { l: "60%", t: "8%", w: 6, h: 6, o: 0.7 },
  { l: "8%", t: "82%", w: 22, h: 6, o: 0.5 }, { l: "34%", t: "78%", w: 10, h: 10, o: 0.85 },
  { l: "48%", t: "62%", w: 36, h: 5, o: 0.3 }, { l: "56%", t: "84%", w: 14, h: 6, o: 0.65 },
];

export default function BaselineHero({
  partnerLabel = "(Brand partner for growing companies)",
  headlineLines = ["We design brands", "and websites that", "move business."],
  intro = "A small senior team for identity, web and motion — clear process, fixed timelines, no hand-offs lost in translation.",
  primaryCta = "Schedule an intro call",
  secondaryCta = "Send a message",
  stats = [
    { value: "75+", label: "Completed projects" },
    { value: "3–4 weeks", label: "From kickoff to live" },
    { value: "100%", label: "On time launches" },
  ],
  panelMark = "Aa",
}: BaselineHeroProps) {
  return (
    <section style={{ fontFamily: FONT }} className="bg-[#CDCDCD] text-[#040404]">
      <div className="mx-auto grid max-w-[1440px] border-x border-[#D2D2D2] lg:grid-cols-[38%_62%]">
        {/* kolom kiri — abu, isi menempel bawah */}
        <div className="flex flex-col border-b border-[#B8B8B8] lg:border-b-0 lg:border-r lg:border-[#B8B8B8]">
          <div className="flex items-center justify-between px-5 py-4 md:px-7" style={{ fontFamily: MONO }}>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#040404]/60">(Studio — Est. 2019)</span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#040404]/60">01 / Home</span>
          </div>

          <div aria-hidden className="hidden flex-1 flex-col justify-center gap-[6px] px-5 md:px-7 lg:flex">
            <span className="h-[14px] w-[180px] bg-[#040404]" />
            <span className="h-[14px] w-[120px] bg-[#040404]/70" />
            <span className="h-[14px] w-[210px] bg-[#040404]/40" />
          </div>

          <div className="px-5 pb-6 pt-10 md:px-7 lg:pt-6">
            <p className="max-w-[340px] text-[14px] leading-relaxed text-[#040404]/75">{intro}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href="#" className="inline-flex items-center gap-1.5 bg-[#040404] px-4 py-2.5 text-[13px] font-medium text-white transition hover:bg-[#131313]">
                {primaryCta}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a href="#" className="inline-flex items-center gap-1.5 bg-[#AFAFAF] px-4 py-2.5 text-[13px] font-medium text-[#040404] transition hover:bg-[#9E9E9E]">
                {secondaryCta}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* statistik serif, tiga sel hairline */}
          <div className="grid grid-cols-3 border-t border-[#B8B8B8]">
            {stats.map((stat, i) => (
              <div key={stat.label} className={`px-4 py-4 md:px-5 ${i > 0 ? "border-l border-[#B8B8B8]" : ""}`}>
                <p style={{ fontFamily: SERIF }} className="text-[26px] leading-none tracking-tight md:text-[34px]">
                  {stat.value}
                </p>
                <p className="mt-2 text-[11px] leading-snug text-[#040404]/65">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* kolom kanan — panel terang, headline + panel hitam */}
        <div className="bg-[#F6F6F6]">
          <div className="flex items-start justify-between gap-6 px-5 py-4 md:px-8">
            <p className="max-w-[240px] text-[12px] leading-snug text-[#6B6B6B]">{partnerLabel}</p>
            <span style={{ fontFamily: MONO }} className="shrink-0 text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B]">
              (Scroll)
            </span>
          </div>

          <h1 className="px-5 text-[13.5vw] font-medium leading-[0.98] tracking-[-0.03em] sm:text-[64px] md:px-8 lg:text-[76px] xl:text-[88px]">
            {headlineLines.map((line, i) => (
              <span key={line} className={`block ${i === headlineLines.length - 1 ? "text-[#040404]" : "text-[#6B6B6B]"}`}>
                {line}
              </span>
            ))}
          </h1>

          {/* panel hitam glitch + huruf serif besar */}
          <div className="relative mx-5 mb-5 mt-7 h-[240px] overflow-hidden bg-[#040404] md:mx-8 md:mb-8 md:h-[300px]">
            {PIXELS.map((p, i) => (
              <span
                key={i}
                aria-hidden
                className="absolute bg-white"
                style={{ left: p.l, top: p.t, width: p.w, height: p.h, opacity: p.o }}
              />
            ))}
            <span
              aria-hidden
              style={{ fontFamily: SERIF }}
              className="absolute bottom-2 right-5 text-[120px] leading-none text-white md:text-[168px]"
            >
              {panelMark}
            </span>
            <span style={{ fontFamily: MONO }} className="absolute left-4 top-4 text-[10px] uppercase tracking-[0.18em] text-white/60">
              (Identity — Web — Motion)
            </span>
            <span style={{ fontFamily: MONO }} className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.18em] text-white/60">
              Baseline / Studio
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
