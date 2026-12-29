import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";

interface VonderConfiguratorProps { frameName?: string; price?: string; ctaLabel?: string; }

const COLORS = [
  { name: "Solid Black", hex: "#0F0F0F" }, { name: "Sand", hex: "#B16F31" },
  { name: "Slate", hex: "#8A939B" }, { name: "Cream", hex: "#EFEEE9" },
];
const LENSES = [
  { name: "Clear", tint: "#F3F3F3", opacity: 0.25 }, { name: "Everyday", tint: "#8A939B", opacity: 0.45 },
  { name: "Solid tint", tint: "#161616", opacity: 0.92 }, { name: "Gradient", tint: "#B16F31", opacity: 0.65 },
  { name: "Transitions®", tint: "#0034DE", opacity: 0.55 },
];

export default function VonderConfigurator({ frameName = "Basel", price = "$299", ctaLabel = "Add to Cart" }: VonderConfiguratorProps) {
  const [color, setColor] = useState(COLORS[0]);
  const [lens, setLens] = useState(LENSES[2]);
  const [added, setAdded] = useState(false);
  return (
    <section style={{ fontFamily: "'Zalando Sans',Helvetica,Arial,sans-serif" }} className="bg-[#F3F3F3] px-4 py-20 text-[#0F0F0F] md:px-6 md:py-32">
      <div className="mx-auto max-w-[1440px]">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#0F0F0F]/50">03 — Configure</p>
        <h2 style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="mt-6 max-w-[900px] text-[clamp(42px,6vw,88px)] leading-[0.98]">
          Style leads. <em className="italic">Function completes it.</em>
        </h2>
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="relative grid min-h-[420px] place-items-center bg-[#EFEEE9] p-8 lg:col-span-7">
            <span className="absolute left-5 top-5 text-[11px] uppercase tracking-[0.18em] text-[#0F0F0F]/50">Frame Style — {frameName}</span>
            <span className="absolute bottom-5 right-5 text-[12px] text-[#0F0F0F]/55">{color.name} · {lens.name}</span>
            <svg viewBox="0 0 720 300" className="w-full max-w-[640px]" role="img" aria-label={`${frameName} glasses in ${color.name} with ${lens.name} lenses`}>
              <defs><linearGradient id="vglass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={lens.tint} stopOpacity={lens.opacity} /><stop offset="1" stopColor={lens.tint} stopOpacity={lens.name === "Gradient" ? 0.12 : lens.opacity * 0.75} /></linearGradient></defs>
              <path d="M70 92 L18 72 M650 92 L702 72" stroke={color.hex} strokeWidth="14" strokeLinecap="round" />
              <rect x="70" y="70" width="250" height="180" rx="42" fill="url(#vglass)" stroke={color.hex} strokeWidth="16" />
              <rect x="400" y="70" width="250" height="180" rx="42" fill="url(#vglass)" stroke={color.hex} strokeWidth="16" />
              <path d="M320 108 C340 88 380 88 400 108" fill="none" stroke={color.hex} strokeWidth="14" strokeLinecap="round" />
              <path d="M116 92 L188 92 L132 226 L92 226Z" fill="#FFFFFF" opacity="0.18" />
              <path d="M446 92 L518 92 L462 226 L422 226Z" fill="#FFFFFF" opacity="0.18" />
              <circle cx="638" cy="108" r="7" fill="#0034DE" />
            </svg>
          </div>
          <div className="lg:col-span-5">
            <div className="flex items-baseline justify-between border-b border-[#E0E0E0] pb-5">
              <h3 style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="text-[40px] leading-none">{frameName}</h3>
              <span className="text-[20px]">{price}</span>
            </div>
            <p className="mt-7 text-[11px] uppercase tracking-[0.18em] text-[#0F0F0F]/50">Color — {color.name}</p>
            <div className="mt-4 flex gap-3">
              {COLORS.map((c) => (
                <button key={c.name} aria-label={c.name} onClick={() => setColor(c)}
                  className={`h-11 w-11 rounded-full border transition ${color.name === c.name ? "ring-2 ring-[#0F0F0F] ring-offset-2 ring-offset-[#F3F3F3]" : "border-[#E0E0E0] hover:scale-105"}`}
                  style={{ background: c.hex }} />
              ))}
            </div>
            <p className="mt-9 text-[11px] uppercase tracking-[0.18em] text-[#0F0F0F]/50">Lenses</p>
            <div className="mt-4 divide-y divide-[#E0E0E0] border-y border-[#E0E0E0]">
              {LENSES.map((l) => (
                <button key={l.name} onClick={() => setLens(l)} className={`flex w-full items-center gap-4 py-4 text-left text-[16px] transition ${lens.name === l.name ? "font-semibold" : "text-[#0F0F0F]/60 hover:text-[#0F0F0F]"}`}>
                  <span className="h-6 w-10 rounded-[6px] border border-[#E0E0E0]" style={{ background: l.tint, opacity: 0.35 + l.opacity * 0.65 }} />
                  {l.name}
                  {lens.name === l.name && <Check size={18} className="ml-auto" />}
                </button>
              ))}
            </div>
            <button onClick={() => setAdded(true)} className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-[#0F0F0F] py-4 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#EFEEE9] transition hover:bg-[#0034DE]">
              {added ? <><Check size={16} /> Added — {frameName}, {color.name}</> : <><ShoppingBag size={16} /> {ctaLabel} — {price}</>}
            </button>
            <p className="mt-4 text-center text-[13px] text-[#0F0F0F]/50">Prescription ready · 30 g · 16h+ battery</p>
          </div>
        </div>
      </div>
    </section>
  );
}
