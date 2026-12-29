import { useState } from "react";
import { Check, Minus } from "lucide-react";

export interface FitoComparisonProps {
  eyebrow?: string;
  headline?: string;
  highlightLabel?: string;
}

type Cell = { text: string; good?: boolean };
const COLUMNS = ["Fitosauna", "Regular sauna", "Infrared cabin"];
const ROWS: { label: string; cells: [Cell, Cell, Cell] }[] = [
  { label: "Material", cells: [{ text: "Thermo aspen wood, handcrafted", good: true }, { text: "Mixed timber construction" }, { text: "Panels and heating elements" }] },
  { label: "Warm-up time", cells: [{ text: "<15 min", good: true }, { text: "≈1 h" }, { text: "≈30 min" }] },
  { label: "Humidity", cells: [{ text: "80–100% wet steam", good: true }, { text: "10–20% dry heat" }, { text: "20–30% dry heat" }] },
  { label: "Aromatherapy", cells: [{ text: "Yes — oils in the steam", good: true }, { text: "Limited" }, { text: "No" }] },
  { label: "Space needed", cells: [{ text: "1 m²", good: true }, { text: "≈4 m²" }, { text: "≈1.5 m²" }] },
  { label: "Installation", cells: [{ text: "Plug & Play, standard socket", good: true }, { text: "Builder + electrician" }, { text: "Assembly required" }] },
];

export default function FitoComparison({ eyebrow = "Comparison", headline = "Why Fitosauna products stand out", highlightLabel = "Recommended" }: FitoComparisonProps) {
  const [column, setColumn] = useState(0);

  return (
    <section className="w-full bg-[#27221A] text-[#FCF6EC]" style={{ fontFamily: "Archivo, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto max-w-[1440px] px-[20px] py-[80px] md:px-[40px] md:py-[128px]">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#D7AF96]" style={{ fontFamily: "'Archivo Narrow', Archivo, Helvetica, Arial, sans-serif" }}>{eyebrow}</p>
        <h2 className="mt-[20px] max-w-[820px] text-[clamp(34px,4.6vw,64px)] font-light leading-[1.05] tracking-[-0.02em]">{headline}</h2>

        <div className="mt-[48px] flex flex-wrap gap-[10px] md:hidden" role="tablist" aria-label="Compare product">
          {COLUMNS.map((col, i) => (
            <button key={col} type="button" role="tab" aria-selected={column === i} onClick={() => setColumn(i)} className={`rounded-full border px-[18px] py-[10px] text-[11px] font-medium uppercase tracking-[0.14em] transition ${column === i ? "border-[#FCF6EC] bg-[#FCF6EC] text-[#27221A]" : "border-[#FCF6EC]/30 text-[#FCF6EC]/70"}`}>{col}</button>
          ))}
        </div>

        <div className="mt-[24px] overflow-x-auto md:mt-[56px]">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#FCF6EC]/25">
                <th scope="col" className="w-[22%] py-[22px] pr-[20px] text-[11px] font-medium uppercase tracking-[0.2em] text-[#736A61]">Feature</th>
                {COLUMNS.map((col, i) => (
                  <th key={col} scope="col" className={`px-[20px] py-[22px] align-top ${i === 0 ? "bg-[#161310]" : ""} ${i !== column ? "hidden md:table-cell" : ""}`}>
                    <span className={`block text-[20px] font-light md:text-[24px] ${i === 0 ? "text-[#D7AF96]" : "text-[#FCF6EC]/80"}`}>{col}</span>
                    {i === 0 && <span className="mt-[8px] inline-block rounded-full border border-[#B98A63] px-[10px] py-[3px] text-[10px] uppercase tracking-[0.16em] text-[#D7AF96]">{highlightLabel}</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.label} className="border-b border-[#FCF6EC]/15">
                  <th scope="row" className="py-[20px] pr-[20px] text-[13px] font-medium uppercase tracking-[0.14em] text-[#FCF6EC]/60">{row.label}</th>
                  {row.cells.map((cell, i) => (
                    <td key={i} className={`px-[20px] py-[20px] align-top ${i === 0 ? "bg-[#161310]" : ""} ${i !== column ? "hidden md:table-cell" : ""}`}>
                      <span className="flex items-start gap-[10px]">
                        {cell.good ? (
                          <span className="mt-[1px] flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-[#B98A63] text-[#161310]"><Check size={12} strokeWidth={2.5} /></span>
                        ) : (
                          <span className="mt-[1px] flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full border border-[#FCF6EC]/25 text-[#736A61]"><Minus size={12} strokeWidth={2} /></span>
                        )}
                        <span className={`text-[15px] leading-[1.5] ${i === 0 ? "text-[#FCF6EC]" : "text-[#FCF6EC]/60"}`}>{cell.text}</span>
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-[28px] max-w-[560px] text-[13px] leading-[1.65] text-[#736A61]">Wet steam at a gentle temperature, in one square metre — the combination a regular sauna or infrared cabin cannot offer at home.</p>
      </div>
    </section>
  );
}
