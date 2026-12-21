// Case studies — rebuild bersih (clean room) dari daftar kasus Baseline Studio; data placeholder.
// Tiga baris besar hairline: nama klien, tag mono, panel visual abstrak CSS, metrik serif; hover mengaktifkan baris.

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export type BaselineCase = {
  client: string;
  tags: string[];
  description: string;
  metric: string;
  metricLabel: string;
  year: string;
};

export type BaselineCasesProps = {
  label?: string;
  heading?: string;
  cases?: BaselineCase[];
};

const FONT = "'Geist', system-ui, sans-serif";
const SERIF = "'Hedvig Letters Serif', 'Averia Serif Libre', Georgia, serif";
const MONO = "'Geist Mono', ui-monospace, monospace";

// panel visual abstrak per kasus — murni CSS, tanpa gambar
function CaseVisual({ variant, active }: { variant: number; active: boolean }) {
  const base = "relative h-[190px] overflow-hidden transition-colors duration-300 md:h-[230px]";
  if (variant % 3 === 0) {
    return (
      <div aria-hidden className={`${base} ${active ? "bg-[#040404]" : "bg-[#131313]"}`}>
        <span className="absolute left-5 top-5 h-[12px] w-[90px] bg-white" />
        <span className="absolute left-5 top-10 h-[12px] w-[56px] bg-white/50" />
        <span style={{ fontFamily: SERIF }} className="absolute bottom-2 right-5 text-[92px] leading-none text-white">Aa</span>
        <span className="absolute bottom-5 left-5 h-[8px] w-[8px] bg-white" />
        <span className="absolute bottom-5 left-8 h-[8px] w-[8px] bg-white/40" />
        <span className="absolute bottom-5 left-11 h-[8px] w-[8px] bg-white/20" />
      </div>
    );
  }
  if (variant % 3 === 1) {
    return (
      <div aria-hidden className={`${base} bg-[#CDCDCD]`}>
        <div className="absolute inset-0 grid grid-cols-4">
          {[0, 1, 2, 3].map((c) => (
            <span key={c} className="border-r border-[#B8B8B8] last:border-0" />
          ))}
        </div>
        <span className={`absolute left-[12%] top-[22%] h-[54%] w-[34%] transition-colors duration-300 ${active ? "bg-[#040404]" : "bg-[#6B6B6B]"}`} />
        <span className="absolute bottom-[18%] right-[10%] h-[10px] w-[70px] bg-[#040404]" />
        <span className="absolute bottom-[10%] right-[10%] h-[10px] w-[44px] bg-[#040404]/50" />
      </div>
    );
  }
  return (
    <div aria-hidden className={`${base} bg-[#F6F6F6]`}>
      <span className={`absolute -right-8 -top-8 h-40 w-40 rounded-full border-[22px] transition-colors duration-300 ${active ? "border-[#040404]" : "border-[#D2D2D2]"}`} />
      <span className="absolute bottom-6 left-5 text-[34px] font-medium leading-none tracking-tight text-[#040404]">
        North<span className="text-[#6B6B6B]">wind</span>
      </span>
      <span style={{ fontFamily: MONO }} className="absolute left-5 top-5 text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B]">
        (Identity system)
      </span>
    </div>
  );
}

export default function BaselineCases({
  label = "(Selected work)",
  heading = "Recent case studies",
  cases = [
    {
      client: "Northwind Finance",
      tags: ["branding", "web design", "development"],
      description: "A fintech platform repositioned around one clear promise, with a new identity and marketing site shipped in four weeks.",
      metric: "+212%",
      metricLabel: "Demo requests after launch",
      year: "2026",
    },
    {
      client: "Atlas Legal",
      tags: ["branding", "2d animations"],
      description: "A regional law firm that finally looks as established as it is — editorial identity, motion system and templates the team runs alone.",
      metric: "3.1×",
      metricLabel: "More qualified enquiries",
      year: "2026",
    },
    {
      client: "Fjord Logistics",
      tags: ["web design", "development"],
      description: "A dense operations product explained on one page: clearer story, faster site, and a sales deck that matches both.",
      metric: "−48%",
      metricLabel: "Bounce rate on key pages",
      year: "2025",
    },
  ],
}: BaselineCasesProps) {
  const [active, setActive] = useState(0);
  return (
    <section style={{ fontFamily: FONT }} className="bg-white text-[#040404]">
      <div className="mx-auto max-w-[1440px] border-x border-[#D9D9D9]">
        <div className="flex flex-wrap items-end justify-between gap-4 px-5 pb-8 pt-14 md:px-8 md:pt-20">
          <div>
            <p style={{ fontFamily: MONO }} className="text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B]">{label}</p>
            <h2 className="mt-3 text-[36px] font-medium leading-none tracking-[-0.02em] sm:text-[52px]">{heading}</h2>
          </div>
          <span style={{ fontFamily: MONO }} className="text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B]">
            03 / Cases — {String(cases.length).padStart(2, "0")}
          </span>
        </div>

        {cases.map((item, i) => {
          const isActive = active === i;
          return (
            <article
              key={item.client}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`grid cursor-pointer gap-6 border-t border-[#D9D9D9] px-5 py-7 transition-colors duration-300 md:grid-cols-[1fr_1.15fr] md:px-8 md:py-9 ${isActive ? "bg-[#F6F6F6]" : "bg-white"}`}
            >
              <div className="flex flex-col">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="flex items-center gap-2 text-[26px] font-medium tracking-tight sm:text-[32px]">
                    {item.client}
                    <ArrowUpRight className={`h-5 w-5 transition-opacity ${isActive ? "opacity-100" : "opacity-25"}`} />
                  </h3>
                  <span style={{ fontFamily: MONO }} className="text-[11px] text-[#6B6B6B]">({item.year})</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1" style={{ fontFamily: MONO }}>
                  {item.tags.map((tag) => (
                    <span key={tag} className="text-[10px] uppercase tracking-[0.16em] text-[#6B6B6B]">{tag}</span>
                  ))}
                </div>
                <p className="mt-4 max-w-[460px] text-[14px] leading-relaxed text-[#6B6B6B]">{item.description}</p>
                <div className="mt-auto flex items-baseline gap-4 pt-8">
                  <span style={{ fontFamily: SERIF }} className="text-[44px] leading-none tracking-tight">{item.metric}</span>
                  <span className="max-w-[180px] text-[12px] leading-snug text-[#6B6B6B]">{item.metricLabel}</span>
                </div>
              </div>
              <CaseVisual variant={i} active={isActive} />
            </article>
          );
        })}
      </div>
    </section>
  );
}
