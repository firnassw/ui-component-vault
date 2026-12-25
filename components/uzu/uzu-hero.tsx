import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface UzuHeroProps { title?: string; brand?: string; }

const DATES = ["01/08_2024", "02/08_2026", "03/08_2022", "04/08_2025", "05/08_2021", "06/08_2026", "07/08_2022", "08/08_2023"];
const WORKS = ["Summit Series", "Flux", "Nokaze", "Radio", "Future of Quantum", "Syn-Grid", "Technics House", "Ellesse"];

export default function UzuHero({ title = "A Creative Label for Thoughtful Ideas and Bold Expressions.", brand = "UZU" }: UzuHeroProps) {
  const [active, setActive] = useState(3);
  return (
    <section style={{fontFamily:"'Neue Haas Grotesk Display','Helvetica Neue',Arial,sans-serif"}} className="relative overflow-hidden bg-[#F2F2F2] px-5 pb-14 pt-5 text-[#020305] sm:px-8">
      <div className="relative z-10 mx-auto flex max-w-[1440px] items-center justify-between">
        <span className="bg-[#020305] px-4 py-2 text-[13px] font-bold uppercase tracking-[0.18em] text-[#F2F2F2]">{brand}</span>
        <span className="flex items-center gap-8 bg-[#020305] px-4 py-2 text-[12px] font-bold uppercase tracking-[0.18em] text-[#F2F2F2]"><ArrowRight size={14} /> Index <ArrowLeft size={14} /></span>
      </div>
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[54%] h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2">
        {[0,1,2,3,4,5].map(i => <span key={i} className="absolute rounded-full border" style={{inset: i * 62, borderColor: i % 3 === 0 ? "#FF3C64" : i % 3 === 1 ? "#020305" : "#D1D1D1", borderWidth: i === 2 ? 3 : 1, transform: `rotate(${i * 24}deg) scaleY(0.72)`, opacity: 0.55}} />)}
      </div>
      <div className="relative mx-auto grid min-h-[640px] max-w-[1440px] content-center gap-10 py-16 md:grid-cols-12">
        <ul className="hidden content-center gap-7 text-[11px] text-[#6A6A6A] md:col-span-3 md:grid">
          {DATES.map((d, i) => <li key={d} className={active === i ? "text-[#FF3C64]" : ""} style={{marginLeft: i * 14}}>{d}</li>)}
        </ul>
        <div className="text-center md:col-span-6">
          <div className="mx-auto grid h-[150px] w-[280px] grid-cols-3 overflow-hidden">
            <span className="bg-[#FF3C64]" /><span className="grid place-items-center bg-[#020305] text-[34px] font-bold text-[#F2F2F2]">24</span><span className="bg-[#D1D1D1]" />
          </div>
          <h1 style={{fontFamily:"'PP Eiko',Georgia,serif"}} className="mx-auto mt-10 max-w-[640px] text-[clamp(34px,5vw,68px)] leading-[1.04] tracking-[-0.02em]">{title}</h1>
          <p className="mt-8 text-[11px] uppercase tracking-[0.18em] text-[#6A6A6A]">Scroll</p>
        </div>
        <ul className="grid content-center gap-5 text-right text-[12px] uppercase md:col-span-3">
          {WORKS.map((w, i) => <li key={w}><button onMouseEnter={() => setActive(i)} className={active === i ? "text-[#FF3C64]" : "text-[#3C3C3C]"}>{w}</button></li>)}
        </ul>
      </div>
      <div className="relative z-10 mx-auto flex max-w-[1440px] justify-between border-t border-[#020305] pt-4 text-[11px] uppercase tracking-[0.14em]"><span>Selected works</span><span className="text-[#FF3C64]">{WORKS[active]}</span><span>Archive →</span></div>
    </section>
  );
}
