import { useState } from "react";
import { ArrowUpRight, Home, PlugZap, Ruler, SlidersHorizontal, Zap } from "lucide-react";

export interface FitoHomesProps {
  eyebrow?: string;
  headline?: string;
  initialIndex?: number;
}

const ROWS = [
  { title: "Minimal footprint", value: "<1 m²", icon: Ruler, text: "Smaller than a wardrobe. It fits a bathroom corner, a balcony or a spare patch of hallway — no renovation, no dedicated sauna room." },
  { title: "Plug & Play", value: "Standard socket", icon: PlugZap, text: "No special wiring and no installer. Place it, fill the steam generator, plug it in and your first session is minutes away." },
  { title: "Low energy use", value: "Steam, not stone", icon: Zap, text: "Heating water into steam takes far less energy than heating a room of air and stones, so each session stays light on the bill." },
  { title: "Discreet presence", value: "Natural wood", icon: Home, text: "Thermo aspen with a quiet, furniture-like presence. It belongs in a calm interior instead of hiding in a utility space." },
  { title: "Flexible comfort", value: "35–55°C", icon: SlidersHorizontal, text: "Adjust heat and session length to the day: a short morning reset or a long, slow evening ritual with aromatherapy." },
];

export default function FitoHomes({ eyebrow = "At home", headline = "Designed for European homes", initialIndex = 0 }: FitoHomesProps) {
  const [index, setIndex] = useState(Math.min(Math.max(initialIndex, 0), ROWS.length - 1));
  const active = ROWS[index];
  const Icon = active.icon;

  return (
    <section className="w-full bg-[#FCF6EC] text-[#27221A]" style={{ fontFamily: "Archivo, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto max-w-[1440px] px-[20px] py-[80px] md:px-[40px] md:py-[128px]">
        <div className="flex flex-wrap items-end justify-between gap-[24px]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#736A61]" style={{ fontFamily: "'Archivo Narrow', Archivo, Helvetica, Arial, sans-serif" }}>{eyebrow}</p>
            <h2 className="mt-[20px] max-w-[760px] text-[clamp(34px,4.6vw,64px)] font-light leading-[1.05] tracking-[-0.02em]">{headline}</h2>
          </div>
          <p className="max-w-[320px] text-[15px] leading-[1.65] text-[#736A61]">Apartments, houses and small bathrooms — a sauna that adapts to the space you already have.</p>
        </div>

        <div className="mt-[56px] grid gap-[48px] lg:grid-cols-[1fr_440px]">
          <ul>
            {ROWS.map((row, i) => (
              <li key={row.title} className="border-t border-[#27221A]/15 last:border-b">
                <button type="button" onClick={() => setIndex(i)} aria-pressed={i === index} className={`flex w-full items-center gap-[20px] py-[22px] text-left transition ${i === index ? "text-[#27221A]" : "text-[#736A61] hover:text-[#27221A]"}`}>
                  <span className="text-[12px] tracking-[0.14em] text-[#B98A63]">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`font-light tracking-[-0.01em] ${i === index ? "text-[28px] md:text-[36px]" : "text-[22px] md:text-[28px]"}`}>{row.title}</span>
                  <span className={`ml-auto hidden text-[13px] uppercase tracking-[0.14em] sm:block ${i === index ? "text-[#B98A63]" : "text-[#736A61]/70"}`}>{row.value}</span>
                  <ArrowUpRight size={19} strokeWidth={1.5} className={`shrink-0 transition ${i === index ? "opacity-100" : "opacity-30"}`} />
                </button>
              </li>
            ))}
          </ul>

          <div className="relative overflow-hidden bg-[#D7AF96] p-[32px] md:p-[44px]">
            <div aria-hidden className="absolute inset-y-0 right-0 flex w-[46%]">
              {["#B98A63", "#C79A72", "#B98A63", "#D7AF96", "#A87E5A", "#C2956E"].map((c, i) => (
                <span key={i} className="h-full flex-1 border-l border-[#27221A]/20" style={{ backgroundColor: c }} />
              ))}
            </div>
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,#D7AF96_38%,rgba(215,175,150,0.25)_72%,rgba(39,34,26,0.18)_100%)]" />
            <div className="relative flex min-h-[340px] flex-col justify-between">
              <span className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#27221A] text-[#FCF6EC]">
                <Icon size={25} strokeWidth={1.25} />
              </span>
              <div className="max-w-[320px]">
                <p className="text-[13px] uppercase tracking-[0.18em] text-[#27221A]/60">{active.value}</p>
                <h3 className="mt-[10px] text-[30px] font-light leading-[1.15]">{active.title}</h3>
                <p className="mt-[14px] text-[15px] leading-[1.7] text-[#27221A]/75">{active.text}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
