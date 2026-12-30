import { useState } from "react";
import { ArrowRight, Blend, ImagePlus, Waves } from "lucide-react";

export interface PryzmFlowProps { headline?: string; body?: string; eyebrow?: string; }

const NODES = [
  { id: "Gradient", icon: Blend, note: "Feed a gradient into the base", bg: "linear-gradient(120deg,#00A5EF,#7a3aff 55%,#FE6E00)" },
  { id: "Glass", icon: Waves, note: "Flute it behind frosted glass", bg: "repeating-linear-gradient(90deg,#77D4FF 0 14px,#0a2a4a 14px 28px,#f4a988 28px 40px)" },
  { id: "Grain", icon: ImagePlus, note: "Finish with film grain", bg: "radial-gradient(circle at 40% 40%,#f4a988,#8f1d04 60%,#171717)" },
];

export default function PryzmFlow({ headline = "Wire it up as a graph", body = "Feed a gradient and effects into a base and watch it resolve live.", eyebrow = "Flow" }: PryzmFlowProps) {
  const [active, setActive] = useState(1);
  return (
    <section className="w-full bg-[#0A0A0A] text-[#FAFAFA]" style={{ fontFamily: "Inter, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto max-w-[1440px] px-[16px] py-[80px] md:px-[40px] md:py-[120px]">
        <p className="mb-[16px] text-[13px] uppercase tracking-[0.2em] text-[#A1A1A1]" style={{ fontFamily: "'Geist Mono', ui-monospace, monospace" }}>{eyebrow}</p>
        <div className="grid items-end gap-[24px] lg:grid-cols-[1.4fr_1fr]">
          <h2 className="text-[clamp(36px,4.6vw,64px)] font-semibold leading-[1.05] tracking-[-0.02em]" style={{ fontFamily: "Poppins, Helvetica, Arial, sans-serif" }}>{headline}</h2>
          <div>
            <p className="text-[16px] leading-[1.6] text-[#A1A1A1]">{body}</p>
            <a href="#" className="mt-[18px] inline-flex items-center gap-[8px] rounded-[8px] bg-[#FAFAFA] px-[18px] py-[11px] text-[14px] font-medium text-[#0A0A0A]">Open Flow<ArrowRight size={15} /></a>
          </div>
        </div>
        <div className="mt-[52px] grid items-center gap-[16px] lg:grid-cols-[1fr_auto_1.2fr]">
          <div className="flex flex-col gap-[12px]">
            {NODES.map((n, i) => {
              const Icon = n.icon;
              return (
                <button key={n.id} type="button" onClick={() => setActive(i)} aria-pressed={active === i}
                  className={"flex items-center gap-[16px] rounded-[14px] border p-[18px] text-left transition " + (active === i ? "border-[#FAFAFA] bg-[#171717]" : "border-[#262626] bg-[#111111] hover:border-[#A1A1A1]")}>
                  <span className="h-[52px] w-[72px] shrink-0 rounded-[8px]" style={{ background: n.bg }} />
                  <span className="min-w-0">
                    <span className="flex items-center gap-[8px] text-[16px] font-medium"><Icon size={16} />{n.id}</span>
                    <span className="mt-[3px] block text-[14px] text-[#A1A1A1]">{n.note}</span>
                  </span>
                  <span className="ml-auto text-[12px] text-[#A1A1A1]" style={{ fontFamily: "'Geist Mono', ui-monospace, monospace" }}>0{i + 1}</span>
                </button>
              );
            })}
          </div>
          <div aria-hidden className="hidden items-center lg:flex">
            <span className="h-px w-[56px] bg-[#262626]" /><span className="h-[9px] w-[9px] rounded-full bg-[#FE6E00]" /><span className="h-px w-[56px] bg-[#262626]" />
          </div>
          <figure>
            <div className="h-[340px] rounded-[16px] transition-all duration-500 md:h-[420px]" style={{ background: NODES[active].bg }} />
            <figcaption className="mt-[10px] flex justify-between text-[12px] text-[#A1A1A1]" style={{ fontFamily: "'Geist Mono', ui-monospace, monospace" }}>
              <span>Base ← {NODES[active].id}</span><span>resolves live · WebGL</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
