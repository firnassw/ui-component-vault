// Comparison — rebuild bersih (clean room) dari section Dwell; teks placeholder, tanpa aset asli.
// Toggle tahun 5/7/10 menggerakkan dua bar kekayaan: Dwell biru langit melawan Buying olive.

import { useState } from "react";

export type DwellComparisonProps = {
  heading?: string;
  subtext?: string;
  years?: number[];
  dwellValues?: number[];
  buyingValues?: number[];
  footnote?: string;
};

const SERIF = "Georgia, 'Times New Roman', serif";

export default function DwellComparison({
  heading = "compared with traditional buying",
  subtext = "A different way to build value over time. See how Dwell compares.",
  years = [5, 7, 10],
  dwellValues = [336, 400, 520],
  buyingValues = [233, 297, 435],
  footnote = "Illustrative only, not a quote, forecast or financial advice. Example figures for a 4-bed, 2-bath house; see terms for full details.",
}: DwellComparisonProps) {
  const [index, setIndex] = useState(0);
  const max = Math.max(...dwellValues, ...buyingValues);
  const rows = [
    { label: "Dwell", value: dwellValues[index], bar: "bg-[#AAD1EE]", note: "$216k invested + 1% Dwell stake" },
    { label: "Buying", value: buyingValues[index], bar: "bg-[#5D5D49]", note: "$216k deposit into property" },
  ];
  return (
    <section className="bg-[#161605] px-5 py-24 text-[#F5F4ED] md:px-12 md:py-36">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 style={{ fontFamily: SERIF }} className="max-w-[620px] text-5xl lowercase leading-[1.02] tracking-tight md:text-7xl">
            {heading}
          </h2>
          <p className="max-w-[320px] text-[17px] leading-relaxed text-[#DAD9D2]">{subtext}</p>
        </div>
        <div className="mt-16 flex flex-wrap items-center gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#DAD9D2]">Wealth built by year</span>
          <div className="flex rounded-full border border-[#F5F4ED]/25 p-1" role="group" aria-label="Choose year">
            {years.map((year, i) => (
              <button
                key={year}
                type="button"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={`rounded-full px-6 py-2 font-mono text-[12px] transition ${i === index ? "bg-[#AAD1EE] text-[#161605]" : "text-[#DAD9D2] hover:text-[#F5F4ED]"}`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-12 space-y-10">
          {rows.map((row) => (
            <div key={row.label}>
              <div className="flex items-baseline justify-between gap-6">
                <span style={{ fontFamily: SERIF }} className="text-3xl tracking-tight">
                  {row.label}
                </span>
                <span className="font-mono text-sm text-[#D1E5F4]">${row.value}k</span>
              </div>
              <div className="mt-3 h-14 overflow-hidden rounded-full bg-[#F5F4ED]/10 md:h-[72px]">
                <div className={`h-full rounded-full ${row.bar} transition-all duration-700`} style={{ width: `${(row.value / max) * 100}%` }} />
              </div>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#DAD9D2]">{row.note}</p>
            </div>
          ))}
        </div>
        <p className="mt-14 max-w-[760px] text-sm leading-relaxed text-[#DAD9D2]/80">{footnote}</p>
      </div>
    </section>
  );
}
