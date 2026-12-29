import { useState } from "react";
import { ArrowUpRight, BadgeCheck, Hammer, Leaf } from "lucide-react";

export interface FitoStandardsProps {
  eyebrow?: string;
  headline?: string;
  originLabel?: string;
}

const ITEMS = [
  { n: "01", icon: BadgeCheck, title: "EU requirements", text: "Built and tested to European safety and quality requirements, so daily steam therapy at home stays worry-free." },
  { n: "02", icon: Hammer, title: "Handcrafted in Latvia", text: "Each barrel is shaped, fitted and finished by hand in Latvia — staves selected, bands tensioned, details checked one by one." },
  { n: "03", icon: Leaf, title: "RoHS compliant", text: "Materials and electronics follow RoHS limits on hazardous substances, keeping the ritual clean for you and the home." },
];

export default function FitoStandards({ eyebrow = "Quality", headline = "Created for long-term use", originLabel = "Thermo aspen wood · Latvia" }: FitoStandardsProps) {
  const [active, setActive] = useState(1);

  return (
    <section className="w-full bg-[#FCF6EC] text-[#27221A]" style={{ fontFamily: "Archivo, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto max-w-[1440px] px-[20px] py-[80px] md:px-[40px] md:py-[128px]">
        <div className="grid gap-[48px] lg:grid-cols-[520px_1fr]">
          <div className="relative min-h-[420px] overflow-hidden bg-[#27221A] text-[#FCF6EC]">
            <div aria-hidden className="absolute inset-0 flex">
              {["#B98A63", "#C79A72", "#A87E5A", "#D7AF96", "#B98A63", "#C2956E", "#A87E5A", "#D0A582", "#B98A63", "#C79A72"].map((c, i) => (
                <span key={i} className="h-full flex-1 border-l border-[#161310]/40" style={{ backgroundColor: c }} />
              ))}
            </div>
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(22,19,16,0.55)_0%,rgba(22,19,16,0)_38%,rgba(22,19,16,0.15)_68%,rgba(22,19,16,0.78)_100%)]" />
            <div aria-hidden className="absolute inset-x-0 top-[26%] h-[14px] bg-[#27221A]" />
            <div aria-hidden className="absolute inset-x-0 top-[68%] h-[14px] bg-[#27221A]" />
            <div className="relative flex h-full min-h-[420px] flex-col justify-between p-[32px] md:p-[40px]">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#FCF6EC]/85" style={{ fontFamily: "'Archivo Narrow', Archivo, Helvetica, Arial, sans-serif" }}>{originLabel}</p>
              <div>
                <p className="max-w-[360px] text-[28px] font-light leading-[1.25]">Wood that loves steam — and ages beautifully with it.</p>
                <p className="mt-[14px] max-w-[360px] text-[14px] leading-[1.65] text-[#FCF6EC]/75">Heat-treated aspen resists moisture, stays smooth to the touch and keeps its warm tone for years of daily sessions.</p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#736A61]" style={{ fontFamily: "'Archivo Narrow', Archivo, Helvetica, Arial, sans-serif" }}>{eyebrow}</p>
            <h2 className="mt-[20px] text-[clamp(34px,4.6vw,64px)] font-light leading-[1.05] tracking-[-0.02em]">{headline}</h2>

            <div className="mt-[48px]">
              {ITEMS.map((item, i) => {
                const Icon = item.icon;
                const isActive = i === active;
                return (
                  <button key={item.n} type="button" onClick={() => setActive(i)} aria-pressed={isActive} className="block w-full border-t border-[#27221A]/15 py-[26px] text-left last:border-b">
                    <span className="flex items-center gap-[20px]">
                      <span className={`text-[13px] tracking-[0.16em] ${isActive ? "text-[#B98A63]" : "text-[#736A61]"}`}>{item.n}</span>
                      <span className={`font-light tracking-[-0.01em] transition ${isActive ? "text-[28px] md:text-[34px]" : "text-[22px] text-[#736A61] md:text-[26px]"}`}>{item.title}</span>
                      <span className={`ml-auto flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full border transition ${isActive ? "border-[#27221A] bg-[#27221A] text-[#FCF6EC]" : "border-[#27221A]/25 text-[#736A61]"}`}>
                        <Icon size={19} strokeWidth={1.5} />
                      </span>
                    </span>
                    <span className={`grid transition-all duration-500 ${isActive ? "mt-[16px] grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                      <span className="overflow-hidden pl-[44px] pr-[64px] text-[15px] leading-[1.7] text-[#736A61]">{item.text}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <a href="#" className="group mt-[36px] inline-flex items-center gap-[12px] text-[11px] font-medium uppercase tracking-[0.16em]">
              Read our quality guide
              <span className="flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[#27221A]/30 transition group-hover:bg-[#D7AF96]"><ArrowUpRight size={16} strokeWidth={1.5} /></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
