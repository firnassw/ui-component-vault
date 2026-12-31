import { useState } from "react";
import { BedDouble, Heart, Soup, ThermometerSun } from "lucide-react";
export interface ColdDonateProps { title?: string; cta?: string; }
const TIERS = [
  { amount: "€10", icon: Soup, label: "Warm meal", text: "brings a hot meal tonight" },
  { amount: "€50", icon: ThermometerSun, label: "Warming winter bundle", text: "keeps someone warm tonight" },
  { amount: "€100", icon: BedDouble, label: "Shelter for a week", text: "gives a bed for a week" },
];
export default function ColdDonate({ title = "Donate now", cta = "Donate" }: ColdDonateProps) {
  const [picked, setPicked] = useState(1);
  return (
    <section className="w-full bg-[#F5F3F0] px-[16px] py-[72px] text-[#471700] md:px-[40px] md:py-[110px]" style={{ fontFamily: "'TeX Gyre Heros Cn', 'Helvetica Neue', Arial, sans-serif" }}>
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-wrap items-end justify-between gap-[18px]">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#B8433A]">04 — Give</p>
            <h2 className="mt-[16px] text-[clamp(44px,7vw,100px)] font-bold uppercase leading-[0.96]">{title}</h2>
          </div>
          <Heart size={44} className="text-[#E5484D]" fill="#E5484D" />
        </div>
        <div className="mt-[44px] grid gap-[14px] md:grid-cols-3">
          {TIERS.map((t, i) => { const Icon = t.icon; return (
            <button key={t.amount} type="button" onClick={() => setPicked(i)} aria-pressed={picked === i}
              className={"rounded-[20px] border p-[28px] text-left transition " + (picked === i ? "border-[#B8433A] bg-[#B8433A] text-[#FFFFFF] shadow-xl" : "border-[#471700]/20 bg-[#F5F0E3] hover:border-[#471700]")}>
              <div className="flex items-center justify-between"><span className="text-[52px] font-bold leading-none">{t.amount}</span><Icon size={30} /></div>
              <p className={"mt-[34px] text-[17px] leading-[1.45] " + (picked === i ? "text-[#FFFFFF]/85" : "text-[#471700]/75")} style={{ fontFamily: "'EMS Felix', Georgia, serif" }}>{t.amount} {t.text}:</p>
              <h3 className="mt-[6px] text-[26px] font-bold uppercase leading-tight">{t.label}</h3>
            </button> ); })}
        </div>
        <a href="#" className="mt-[30px] inline-flex items-center gap-[10px] rounded-full bg-[#471700] px-[28px] py-[16px] text-[13px] font-bold uppercase tracking-[0.16em] text-[#F5F0E3] transition hover:bg-[#B8433A]"><Heart size={16} /> {cta} {TIERS[picked].amount}</a>
      </div>
    </section>
  );
}
