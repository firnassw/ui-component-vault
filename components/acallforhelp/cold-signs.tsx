import { useState } from "react";
import { Eye, MoonStar, Shirt } from "lucide-react";
export interface ColdSignsProps { title?: string; body?: string; }
const SIGNS = [
  { icon: MoonStar, label: "Outside for hours", text: "Someone sitting or lying outside for hours on a freezing night." },
  { icon: Shirt, label: "Not dressed for cold", text: "Clothing that clearly does not protect against the temperature." },
  { icon: Eye, label: "Easy to walk past", text: "Some signs are easy to walk past. It is easy to look away." },
];
export default function ColdSigns({ title = "Some signs are easy to walk past.", body = "Someone sitting or lying outside for hours, not dressed for the cold. It’s easy to look away." }: ColdSignsProps) {
  const [active, setActive] = useState(0);
  return (
    <section className="w-full bg-[#F5F3F0] px-[16px] py-[72px] text-[#471700] md:px-[40px] md:py-[110px]" style={{ fontFamily: "'TeX Gyre Heros Cn', 'Helvetica Neue', Arial, sans-serif" }}>
      <div className="mx-auto max-w-[1240px]">
        <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#B8433A]">01 — Notice</p>
        <h2 className="mt-[18px] max-w-[820px] text-[clamp(40px,6vw,84px)] font-bold uppercase leading-[0.98]">{title}</h2>
        <p className="mt-[22px] max-w-[560px] text-[19px] leading-[1.5]" style={{ fontFamily: "'EMS Felix', Georgia, serif" }}>{body}</p>
        <div className="mt-[48px] grid gap-[14px] md:grid-cols-3">
          {SIGNS.map((s, i) => { const Icon = s.icon; return (
            <button key={s.label} type="button" onClick={() => setActive(i)} aria-pressed={active === i}
              className={"rounded-[18px] border p-[26px] text-left transition " + (active === i ? "border-[#471700] bg-[#471700] text-[#F5F0E3]" : "border-[#471700]/20 bg-[#F5F0E3] hover:border-[#471700]")}>
              <Icon size={28} className={active === i ? "text-[#E5484D]" : "text-[#B8433A]"} />
              <h3 className="mt-[44px] text-[26px] font-bold uppercase leading-tight">{s.label}</h3>
              <p className={"mt-[10px] text-[16px] leading-[1.5] " + (active === i ? "text-[#F5F0E3]/85" : "text-[#471700]/75")} style={{ fontFamily: "'EMS Felix', Georgia, serif" }}>{s.text}</p>
            </button> ); })}
        </div>
      </div>
    </section>
  );
}
