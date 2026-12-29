import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface VonderModelsProps { title?: string; subtitle?: string; }

const MODELS = [
  { name: "Antwerp", price: "$399", colors: 4, shape: "Bold square", w: 150, h: 104, r: 22, hex: "#0F0F0F" },
  { name: "Basel", price: "$299", colors: 5, shape: "Soft rectangle", w: 156, h: 96, r: 34, hex: "#B16F31" },
  { name: "Oslo", price: "$399", colors: 3, shape: "Round panto", w: 132, h: 118, r: 58, hex: "#1C1F21" },
];

export default function VonderModels({ title = "Timeless Design", subtitle = "Three frames. Six models. Nothing to explain." }: VonderModelsProps) {
  const [kind, setKind] = useState<"Eyeglasses" | "Sunglasses">("Sunglasses");
  const [sel, setSel] = useState("Basel");
  return (
    <section style={{ fontFamily: "'Zalando Sans',Helvetica,Arial,sans-serif" }} className="bg-[#EFEEE9] px-4 py-20 text-[#0F0F0F] md:px-6 md:py-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#0F0F0F]/50">04 — The frames</p>
            <h2 style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="mt-5 text-[clamp(42px,6vw,88px)] leading-[0.98]">{title}</h2>
            <p style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="mt-3 text-[clamp(20px,2.4vw,30px)] italic text-[#0F0F0F]/60">{subtitle}</p>
          </div>
          <div className="flex rounded-full border border-[#0F0F0F]/25 p-1">
            {(["Eyeglasses", "Sunglasses"] as const).map((k) => (
              <button key={k} onClick={() => setKind(k)} className={`rounded-full px-6 py-3 text-[13px] font-medium transition ${kind === k ? "bg-[#0F0F0F] text-[#EFEEE9]" : "hover:opacity-60"}`}>{k}</button>
            ))}
          </div>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {MODELS.map((m) => (
            <article key={m.name} onClick={() => setSel(m.name)}
              className={`cursor-pointer p-7 transition md:p-9 ${sel === m.name ? "bg-[#0F0F0F] text-[#EFEEE9]" : "bg-[#F3F3F3] hover:bg-[#E0E0E0]/60"}`}>
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] opacity-60">
                <span>{kind}</span><span>{m.colors} colors</span>
              </div>
              <svg viewBox="0 0 420 190" className="mx-auto my-12 w-full max-w-[360px]" role="img" aria-label={`${m.name} ${kind.toLowerCase()}`}>
                <rect x={210 - m.w - 14} y={(190 - m.h) / 2} width={m.w} height={m.h} rx={m.r}
                  fill={kind === "Sunglasses" ? "#161616" : "#FFFFFF"} fillOpacity={kind === "Sunglasses" ? 0.92 : 0.35}
                  stroke={sel === m.name ? "#EFEEE9" : m.hex} strokeWidth="11" />
                <rect x={224} y={(190 - m.h) / 2} width={m.w} height={m.h} rx={m.r}
                  fill={kind === "Sunglasses" ? "#161616" : "#FFFFFF"} fillOpacity={kind === "Sunglasses" ? 0.92 : 0.35}
                  stroke={sel === m.name ? "#EFEEE9" : m.hex} strokeWidth="11" />
                <path d="M196 74 C204 64 216 64 224 74" fill="none" stroke={sel === m.name ? "#EFEEE9" : m.hex} strokeWidth="10" strokeLinecap="round" />
                <circle cx={218 + m.w} cy={82} r="5" fill="#0034DE" />
              </svg>
              <div className="flex items-baseline justify-between border-t pt-6" style={{ borderColor: sel === m.name ? "rgba(239,238,233,.2)" : "rgba(15,15,15,.15)" }}>
                <div>
                  <h3 style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="text-[36px] leading-none">{m.name}</h3>
                  <p className="mt-2 text-[13px] opacity-60">{m.shape} · Acetate</p>
                </div>
                <div className="text-right">
                  <p className="text-[20px] font-medium">{m.price}</p>
                  <span className="mt-1 flex items-center gap-1 text-[12px] uppercase tracking-[0.12em] opacity-70">Configure <ArrowUpRight size={14} /></span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
