import { useState } from "react";
import { ArrowUpRight, Award } from "lucide-react";

interface SuryaAwardsProps { heading?: string; available?: string; }

const AWARDS = [
  ["3×", "Independent of the Year", "Nominee 2023–25"],
  ["1×", "Ecommerce of the Year", "Nominee 2024"],
  ["10×", "Site of the Day", "Awwwards"],
  ["10×", "Developer Award", "Awwwards"],
  ["5×", "Website of the Day", "FWA"],
  ["8×", "Website of the Day", "CSSDA"],
  ["1×", "Website of the Month", "CSSDA"],
];

export default function SuryaAwards({ heading = "International recognition", available = "01/2027" }: SuryaAwardsProps) {
  const [active, setActive] = useState(2);
  return (
    <section style={{fontFamily:"'Plakat Grotesk','Arial Narrow',Arial,sans-serif"}} className="bg-[#000000] px-5 py-20 text-[#FFFFFF] sm:px-8">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-bold uppercase text-[#FFFFFF]/50">Info:</p>
          <h2 className="mt-4 text-[min(9.2vw,42px)] sm:text-[clamp(42px,6vw,88px)] font-bold uppercase leading-[0.9]">{heading}</h2>
          <p className="mt-6 max-w-[420px] text-[15px] uppercase leading-[1.5] text-[#FFFFFF]/70">His work has earned recognition from Awwwards, the FWA, and CSS Design Awards.</p>
          <div className="mt-12 border-t border-[#FFFFFF]/25 pt-5">
            <p className="text-[11px] font-bold uppercase text-[#FFFFFF]/50">Available from:</p>
            <p className="text-[56px] font-bold leading-none text-[#75FE4F]">{available}</p>
            <a href="#" className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold uppercase underline underline-offset-4">More about <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <ul className="lg:col-span-7">
          {AWARDS.map(([count, title, note], i) => (
            <li key={title + note}>
              <button onMouseEnter={() => setActive(i)} onClick={() => setActive(i)} className={`grid w-full grid-cols-[72px_1fr_auto] items-center gap-4 border-t border-[#FFFFFF]/25 py-5 text-left uppercase transition-colors last:border-b ${active === i ? "text-[#75FE4F]" : ""}`}>
                <span className="text-[clamp(34px,4vw,58px)] font-bold leading-none">{count}</span>
                <span><span className="block text-[clamp(18px,2.4vw,30px)] font-bold leading-none">{title}</span><span className="mt-1 block text-[11px] text-[#FFFFFF]/50">{note}</span></span>
                <Award size={22} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
