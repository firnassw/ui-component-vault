import { useState } from "react";
import { ArrowRight } from "lucide-react";

interface UzuStrengthProps { heading?: string; note?: string; }

const ITEMS = [
  ["Curated Teams", "Bringing together the right creators for every challenge.", "課題や目的に合わせて、必要な専門性を見極め、最適なチームを編成します。"],
  ["Memorable Creativity", "Creating work that leaves a lasting impression.", "美しいだけでは終わらない、人の心に残り続ける表現を目指しています。"],
  ["Creative Direction", "Unlocking the unique strengths of every creator.", "個性を尊重したディレクションによって、より良いクリエイティブを実現します。"],
];

export default function UzuStrength({ heading = "Production Strength", note = "Three ways the vortex works." }: UzuStrengthProps) {
  const [active, setActive] = useState(0);
  return (
    <section style={{fontFamily:"'Neue Haas Grotesk Display','Helvetica Neue',Arial,sans-serif"}} className="bg-[#F2F2F2] px-5 py-20 text-[#020305] sm:px-8">
      <div className="mx-auto max-w-[1440px]">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF3C64]">{heading}</p>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
          {ITEMS.map(([name], i) => <button key={name} onClick={() => setActive(i)} className={`text-[clamp(28px,4.6vw,64px)] font-medium leading-none tracking-[-0.03em] ${active === i ? "text-[#020305]" : "text-[#D1D1D1]"}`}>{name}</button>)}
        </div>
        <div className="mt-14 grid gap-10 border-t-2 border-[#020305] pt-10 md:grid-cols-12">
          <p className="text-[64px] font-medium leading-none text-[#FF3C64] md:col-span-2">{String(active + 1).padStart(2, "0")}</p>
          <div className="md:col-span-6">
            <h3 style={{fontFamily:"'PP Eiko',Georgia,serif"}} className="text-[clamp(30px,4vw,54px)] leading-[1.08]">{ITEMS[active][1]}</h3>
            <p className="mt-6 max-w-[520px] text-[15px] leading-[2] text-[#6A6A6A]">{ITEMS[active][2]}</p>
          </div>
          <div className="md:col-span-4 md:text-right">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#6A6A6A]">{note}</p>
            <button onClick={() => setActive((active + 1) % ITEMS.length)} className="mt-8 inline-flex items-center gap-3 bg-[#020305] px-5 py-3 text-[12px] font-bold uppercase tracking-[0.16em] text-[#F2F2F2]">Next <ArrowRight size={16} className="text-[#FF3C64]" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
