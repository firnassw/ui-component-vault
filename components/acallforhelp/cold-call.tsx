import { useState } from "react";
import { MapPin, PhoneCall } from "lucide-react";
export interface ColdCallProps { title?: string; body?: string; }
const REGIONS = ["Vienna", "Burgenland", "Styria", "Carinthia", "Salzburg", "Tyrol", "Vorarlberg", "Upper Austria", "Lower Austria"];
export default function ColdCall({ title = "Now it’s your call.", body = "Tell us when and where you saw them, and what they look like. We will go and check on them." }: ColdCallProps) {
  const [region, setRegion] = useState("Vienna");
  return (
    <section className="w-full bg-[#F5F0E3] px-[16px] py-[72px] text-[#471700] md:px-[40px] md:py-[110px]" style={{ fontFamily: "'TeX Gyre Heros Cn', 'Helvetica Neue', Arial, sans-serif" }}>
      <div className="mx-auto max-w-[1240px]">
        <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#B8433A]">03 — Call</p>
        <div className="mt-[18px] grid gap-[40px] lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="text-[clamp(44px,7vw,100px)] font-bold uppercase leading-[0.96]">{title}</h2>
            <p className="mt-[22px] max-w-[480px] text-[19px] leading-[1.55]" style={{ fontFamily: "'EMS Felix', Georgia, serif" }}>{body}</p>
            <div className="mt-[34px] rounded-[18px] bg-[#471700] p-[26px] text-[#F5F0E3]">
              <p className="flex items-center gap-[8px] text-[12px] font-bold uppercase tracking-[0.18em]"><MapPin size={15} className="text-[#E5484D]" /> In {region} call</p>
              <p className="mt-[14px] text-[clamp(34px,4.5vw,56px)] font-bold leading-none tracking-tight">01 480 45 53</p>
              <a href="tel:+4314804553" className="mt-[22px] inline-flex items-center gap-[10px] rounded-full bg-[#E5484D] px-[24px] py-[14px] text-[13px] font-bold uppercase tracking-[0.16em] text-[#FFFFFF] transition hover:bg-[#B8433A]"><PhoneCall size={16} /> Call now</a>
            </div>
          </div>
          <ul className="divide-y divide-[#471700]/15 border-y border-[#471700]/15">
            {REGIONS.map(r => (
              <li key={r}>
                <button type="button" onClick={() => setRegion(r)} aria-pressed={region === r} className={"flex w-full items-center justify-between py-[17px] text-left text-[22px] font-bold uppercase tracking-tight transition md:text-[28px] " + (region === r ? "text-[#B8433A]" : "hover:pl-[8px]")}>
                  <span>In {r}</span><span className="text-[13px] font-semibold normal-case tracking-normal text-[#471700]/60" style={{ fontFamily: "'EMS Felix', Georgia, serif" }}>cold-night phone</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
