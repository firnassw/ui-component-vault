import { useState } from "react";

export interface MichelMetricsProps { headline?: string; specimen?: string; }

const WEIGHTS = ["Regular", "Italic", "Bold", "Bold Italic"];
const METRICS = [
  { label: "Ascender", value: 1010 },
  { label: "Cap Height", value: 700 },
  { label: "x-height", value: 450 },
  { label: "Baseline", value: 0 },
  { label: "Descender", value: -450 },
];

export default function MichelMetrics({ headline = "Select the weight", specimen = "Rg" }: MichelMetricsProps) {
  const [weight, setWeight] = useState(0);
  const cls = ["font-normal", "font-normal italic", "font-bold", "font-bold italic"][weight];
  return (
    <section className="w-full bg-[#F5F5F5] text-[#171717]" style={{ fontFamily: "Michelangelus, Georgia, 'Times New Roman', serif" }}>
      <div className="mx-auto grid max-w-[1440px] gap-[48px] px-[16px] py-[80px] md:px-[40px] md:py-[120px] lg:grid-cols-[380px_1fr]">
        <div>
          <p className="mb-[18px] text-[13px] uppercase tracking-[0.22em] text-[#5B74EB]">Typeface · Metrics</p>
          <h2 className="text-[clamp(36px,4vw,56px)] leading-[1.05]">{headline}</h2>
          <div className="mt-[32px] flex flex-col gap-[8px]" role="group" aria-label="Weights">
            {WEIGHTS.map((w, i) => (
              <button key={w} type="button" onClick={() => setWeight(i)} aria-pressed={weight === i}
                className={"flex items-center justify-between rounded-[6px] border px-[18px] py-[14px] text-left text-[19px] transition " + (weight === i ? "border-[#5B74EB] bg-[#5B74EB] text-white" : "border-[#171717]/15 bg-white hover:border-[#FF80EB]")}>
                {w}<span className="text-[13px] italic opacity-70">{i === weight ? "selected" : "400 / 700"}</span>
              </button>
            ))}
          </div>
          <dl className="mt-[32px]">
            {METRICS.map((m) => (
              <div key={m.label} className="flex items-baseline justify-between border-b border-[#E5E5E5] py-[10px]">
                <dt className="text-[15px] italic text-[#4D4D4D]">{m.label}</dt>
                <dd className="text-[19px] tabular-nums">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative flex min-h-[480px] items-center justify-center overflow-hidden rounded-[8px] bg-[#EDEDE9]">
          {METRICS.map((m, i) => (
            <div key={m.label} aria-hidden className="absolute left-0 right-0 border-t border-dashed" style={{ top: `${12 + i * 19}%`, borderColor: i === 3 ? "#FF80EB" : "#5B74EB66" }}>
              <span className="absolute right-[14px] top-[-10px] bg-[#EDEDE9] px-[6px] text-[12px] italic text-[#4D4D4D]">{m.label} {m.value}</span>
            </div>
          ))}
          <p className={"relative select-none text-[clamp(180px,28vw,400px)] leading-none " + cls}>{specimen}</p>
          <span className="absolute bottom-[16px] left-[16px] rounded-full bg-[#171717] px-[14px] py-[6px] text-[13px] italic text-[#FDD9FF]">Michelangelus {WEIGHTS[weight]}</span>
        </div>
      </div>
    </section>
  );
}
