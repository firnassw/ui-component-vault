import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface SuryaProjectsProps { heading?: string; count?: string; }

const PROJECTS = [
  ["OA", "Agency Website", "Studio Partner", "2026"], ["DW", "Housing Platform", "Design Group", "2026"],
  ["MV", "Portfolio", "Designer", "2026"], ["AC", "Creative Portfolio", "Design Partner", "2026"],
  ["YB", "Photography Site", "Design Partner", "2026"], ["CS", "Champ Studio", "Design Partner", "2025"],
  ["SK", "SofaKnows", "Collaborator", "2025"], ["PT", "Power Type", "Design Partner", "2024"],
  ["MG", "Massive Good", "Independent", "2025"], ["ZT", "Zerotrillion", "Developer", "2025"],
  ["MF", "Mode Festival", "Studio", "2026"], ["FF", "Freeform Festival", "Design Partner", "2026"],
  ["OT", "Overtone Festival", "Collaborator", "2026"], ["CF", "Carles Faus", "Studio", "2024"],
  ["CG", "Cristina Gomez", "Collaborator", "2025"],
];

export default function SuryaProjects({ heading = "Projects", count = "(15)" }: SuryaProjectsProps) {
  const [active, setActive] = useState(0);
  return (
    <section style={{fontFamily:"'Plakat Grotesk','Arial Narrow',Arial,sans-serif"}} className="bg-[#FFFFFF] px-5 py-16 text-[#000000] sm:px-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-end justify-between gap-4 sm:gap-6">
          <h2 className="text-[11vw] sm:text-[clamp(64px,13vw,190px)] font-bold uppercase leading-[0.8] tracking-[-0.03em]">{heading}</h2>
          <p className="pb-3 text-[clamp(24px,4vw,54px)] font-bold">{count}</p>
        </div>
        <ul className="mt-12">
          {PROJECTS.map(([mark, name, withWho, year], i) => (
            <li key={name}>
              <a href="#" onMouseEnter={() => setActive(i)} className={`group grid grid-cols-[40px_1fr_auto] items-center gap-4 border-t-2 border-[#000000] py-4 uppercase transition-colors md:grid-cols-[90px_110px_1fr_1fr_80px_32px] ${active === i ? "bg-[#75FE4F]" : ""}`}>
                <span className="text-[12px] font-bold">P.{String(i + 1).padStart(2, "0")}</span>
                <span className="hidden text-[38px] font-bold leading-none md:block">{mark}</span>
                <span className="text-[clamp(22px,3.4vw,44px)] font-bold leading-none">{name}</span>
                <span className="hidden text-[12px] font-bold md:block">With: {withWho}</span>
                <span className="text-[12px] font-bold">{year}</span>
                <ArrowUpRight className="hidden md:block" size={24} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
