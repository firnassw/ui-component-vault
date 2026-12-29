import { useState } from "react";
import { ArrowRight, ArrowUpRight, Play, RotateCcw, ShieldCheck } from "lucide-react";

export interface FitoChooseProps {
  eyebrow?: string;
  headline?: string;
  trialDays?: number;
}

const MODELS = [
  { name: "Fitosauna Compact", detail: "For one · <1 m² · bathroom friendly" },
  { name: "Fitosauna Classic", detail: "For one, extra legroom · <1 m²" },
  { name: "Fitosauna Duo", detail: "For two · shared ritual · ≈1.4 m²" },
];

export default function FitoChoose({ eyebrow = "Choose yours", headline = "Choose your perfect sauna", trialDays = 30 }: FitoChooseProps) {
  const [selected, setSelected] = useState(0);

  return (
    <section className="relative w-full overflow-hidden bg-[#27221A] text-[#FCF6EC]" style={{ fontFamily: "Archivo, Helvetica, Arial, sans-serif" }}>
      <div aria-hidden className="absolute -left-[140px] top-[-120px] h-[420px] w-[560px] rotate-[-16deg] rounded-[100%] bg-[#B98A63]/20 blur-[80px]" />
      <div aria-hidden className="absolute bottom-[-160px] right-[10%] h-[360px] w-[520px] rounded-[100%] bg-[#FCF6EC]/8 blur-[80px]" />
      <div className="relative mx-auto max-w-[1440px] px-[20px] py-[80px] md:px-[40px] md:py-[128px]">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#D7AF96]" style={{ fontFamily: "'Archivo Narrow', Archivo, Helvetica, Arial, sans-serif" }}>{eyebrow}</p>
        <div className="mt-[20px] flex flex-wrap items-end justify-between gap-[28px]">
          <h2 className="max-w-[760px] text-[clamp(38px,5.6vw,80px)] font-light leading-[1.02] tracking-[-0.02em]">{headline}</h2>
          <a href="#" className="group flex items-center gap-[14px] text-[11px] font-medium uppercase tracking-[0.16em]">
            <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#FCF6EC]/40 transition group-hover:bg-[#FCF6EC] group-hover:text-[#27221A]">
              <Play size={17} fill="currentColor" strokeWidth={1.5} />
            </span>
            See how it works
          </a>
        </div>

        <div className="mt-[64px] grid gap-[20px] md:grid-cols-3">
          {MODELS.map((model, i) => {
            const isActive = i === selected;
            return (
              <button key={model.name} type="button" onClick={() => setSelected(i)} aria-pressed={isActive} className={`group border p-[28px] text-left transition md:p-[32px] ${isActive ? "border-[#D7AF96] bg-[#161310]" : "border-[#FCF6EC]/20 hover:border-[#FCF6EC]/50"}`}>
                <span aria-hidden className="flex h-[150px] items-end justify-center gap-[3px] overflow-hidden">
                  {["#A87E5A", "#B98A63", "#D7AF96", "#C79A72", "#B98A63", "#D0A582", "#A87E5A"].map((c, j) => (
                    <span key={j} className="w-[26px] rounded-t-[13px] transition-all duration-500" style={{ backgroundColor: c, height: `${118 + (j === 3 ? 32 : j === 2 || j === 4 ? 20 : j === 1 || j === 5 ? 8 : 0)}px`, opacity: isActive ? 1 : 0.55 }} />
                  ))}
                </span>
                <span className="mt-[26px] flex items-baseline justify-between gap-[12px]">
                  <span className="text-[22px] font-light">{model.name}</span>
                  <span className={`text-[11px] uppercase tracking-[0.16em] ${isActive ? "text-[#D7AF96]" : "text-[#736A61]"}`}>{isActive ? "Selected" : `0${i + 1}`}</span>
                </span>
                <span className="mt-[8px] block text-[14px] text-[#FCF6EC]/60">{model.detail}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-[56px] grid items-center gap-[36px] border-t border-[#FCF6EC]/20 pt-[44px] lg:grid-cols-[1fr_auto]">
          <div className="grid gap-[28px] sm:grid-cols-3">
            <div className="flex gap-[16px]">
              <ShieldCheck size={26} strokeWidth={1.25} className="shrink-0 text-[#D7AF96]" />
              <div>
                <p className="text-[17px] font-medium">Try it risk-free for {trialDays} days</p>
                <p className="mt-[6px] text-[14px] leading-[1.6] text-[#FCF6EC]/60">Live with the ritual first. Decide with experience, not a brochure.</p>
              </div>
            </div>
            <div className="flex gap-[16px]">
              <RotateCcw size={26} strokeWidth={1.25} className="shrink-0 text-[#D7AF96]" />
              <div>
                <p className="text-[17px] font-medium">Money-back guarantee</p>
                <p className="mt-[6px] text-[14px] leading-[1.6] text-[#FCF6EC]/60">Free return within the trial period if it is not for you.</p>
              </div>
            </div>
            <div className="flex gap-[16px]">
              <ArrowUpRight size={26} strokeWidth={1.25} className="shrink-0 text-[#D7AF96]" />
              <div>
                <p className="text-[17px] font-medium">Personal consultation</p>
                <p className="mt-[6px] text-[14px] leading-[1.6] text-[#FCF6EC]/60">We help you check space, placement and the right model.</p>
              </div>
            </div>
          </div>
          <a href="#" className="flex items-center justify-center gap-[12px] rounded-full bg-[#FCF6EC] px-[32px] py-[18px] text-[11px] font-medium uppercase tracking-[0.16em] text-[#27221A] transition hover:bg-[#D7AF96]">
            Explore all saunas <ArrowRight size={16} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}
