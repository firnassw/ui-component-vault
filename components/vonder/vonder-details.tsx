import { useState } from "react";
import { BatteryCharging, Feather, Layers, Volume2 } from "lucide-react";

interface VonderDetailsProps { title?: string; weight?: string; battery?: string; }

const SPECS = [
  { icon: Layers, k: "Acetate Frame", v: "Hand-finished", d: "Plant-based acetate, polished for days — not moulded in minutes. Five-barrel hinges, replaceable nose pads." },
  { icon: Feather, k: "30 g", v: "All-day weight", d: "Lighter than most sunglasses. Balanced front-to-back so it disappears by the second hour." },
  { icon: Volume2, k: "Rich Stereo Sound", v: "Open-ear", d: "Directional speakers keep calls private and the street audible. Music with actual low end." },
  { icon: BatteryCharging, k: "16h+ Battery", v: "80% in 25 min", d: "A full waking day on one charge. A coffee-length top-up takes you to eighty percent." },
];

export default function VonderDetails({ title = "Product Details", weight = "30g", battery = "16h+" }: VonderDetailsProps) {
  const [sel, setSel] = useState(3);
  return (
    <section style={{ fontFamily: "'Zalando Sans',Helvetica,Arial,sans-serif" }} className="bg-[#FFFFFF] px-4 py-20 text-[#0F0F0F] md:px-6 md:py-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-[#E0E0E0] pt-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#0F0F0F]/50">09 — Specification</p>
            <h2 style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="mt-5 text-[clamp(42px,6vw,88px)] leading-[0.98]">{title}</h2>
          </div>
          <p className="text-[15px] text-[#0F0F0F]/55">{weight} · {battery} battery · IPX4</p>
        </div>
        <div className="mt-14 grid gap-px border border-[#E0E0E0] bg-[#E0E0E0] sm:grid-cols-2 lg:grid-cols-4">
          {SPECS.map((s, i) => (
            <button key={s.k} onClick={() => setSel(i)} className={`p-8 text-left transition md:p-10 ${sel === i ? "bg-[#0F0F0F] text-[#EFEEE9]" : "bg-[#FFFFFF] hover:bg-[#F3F3F3]"}`}>
              <s.icon size={28} strokeWidth={1.5} className={sel === i ? "text-[#0034DE]" : ""} />
              <p style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="mt-14 text-[clamp(28px,2.6vw,38px)] leading-[1.05]">{s.k}</p>
              <p className={`mt-2 text-[12px] font-medium uppercase tracking-[0.16em] ${sel === i ? "text-[#EFEEE9]/55" : "text-[#0F0F0F]/45"}`}>{s.v}</p>
              <p className={`mt-5 text-[15px] leading-[1.65] ${sel === i ? "text-[#EFEEE9]/75" : "text-[#0F0F0F]/60"}`}>{s.d}</p>
            </button>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-[13px] text-[#0F0F0F]/55">
          <span>Camera — none, by design</span><span>Microphones — 4, beamforming</span>
          <span>Connectivity — Bluetooth 5.4</span><span>In the box — case, cable, cloth</span>
        </div>
      </div>
    </section>
  );
}
