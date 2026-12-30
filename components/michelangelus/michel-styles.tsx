import { useState } from "react";

export interface MichelStylesProps { headline?: string; body?: string; specimen?: string; }

const STYLES = [
  { name: "Regular", cls: "font-normal", note: "Editorial text and documents" },
  { name: "Italic", cls: "font-normal italic", note: "Calligraphic initial forms" },
  { name: "Bold", cls: "font-bold", note: "Titles and monumental presence" },
  { name: "Bold Italic", cls: "font-bold italic", note: "Emphasis with identity" },
];

export default function MichelStyles({ headline = "Renaissance polyphony of styles and characters", body = "A well-balanced, elegant, classic font in four styles — versatile for editorial content, titles and institutional use, yet it never blends in or dissolves.", specimen = "Harmony" }: MichelStylesProps) {
  const [selected, setSelected] = useState(0);
  return (
    <section className="w-full bg-[#FDD9FF] text-[#171717]" style={{ fontFamily: "Michelangelus, Georgia, 'Times New Roman', serif" }}>
      <div className="mx-auto max-w-[1440px] px-[16px] py-[80px] md:px-[40px] md:py-[120px]">
        <p className="mb-[18px] text-[13px] uppercase tracking-[0.22em] text-[#5B74EB]">Typeface · Four styles</p>
        <h2 className="max-w-[920px] text-[clamp(36px,4.6vw,66px)] leading-[1.05]">{headline}</h2>
        <p className="mt-[24px] max-w-[640px] text-[18px] leading-[1.6] text-[#4D4D4D]">{body}</p>
        <div className="mt-[48px] grid gap-[12px] sm:grid-cols-2 lg:grid-cols-4">
          {STYLES.map((s, i) => (
            <button key={s.name} type="button" onClick={() => setSelected(i)} aria-pressed={selected === i}
              className={"rounded-[8px] border p-[24px] text-left transition " + (selected === i ? "border-[#5B74EB] bg-[#171717] text-[#F5F5F5]" : "border-[#171717]/15 bg-[#F5F5F5] hover:border-[#5B74EB]")}>
              <span className={"block text-[64px] leading-none " + s.cls}>Aa</span>
              <span className="mt-[20px] block text-[19px]">{s.name}</span>
              <span className={"mt-[6px] block text-[14px] italic " + (selected === i ? "text-[#FF9CEF]" : "text-[#4D4D4D]")}>{s.note}</span>
            </button>
          ))}
        </div>
        <p className={"mt-[40px] overflow-hidden whitespace-nowrap text-[clamp(56px,10vw,150px)] leading-none " + STYLES[selected].cls}>
          {specimen} <span className="text-[#5B74EB]">{STYLES[selected].name}</span>
        </p>
      </div>
    </section>
  );
}
