import { useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
export interface NapHeroProps { firstName?: string; lastName?: string; role?: string; place?: string; }
const TILES = [
  { cls: "left-[6%] top-[8%] h-[150px] w-[104px] -rotate-3", bg: "linear-gradient(160deg,#4F4D4D,#000000 70%)" },
  { cls: "right-[10%] top-[4%] h-[190px] w-[132px] rotate-2", bg: "linear-gradient(200deg,#D9D9D9,#9F9C9C 60%,#4F4D4D)" },
  { cls: "left-[16%] bottom-[10%] h-[120px] w-[170px] rotate-1", bg: "radial-gradient(circle at 30% 30%,#EEEEEE,#9F9C9C 55%,#1F1F1F)" },
  { cls: "right-[6%] bottom-[16%] h-[160px] w-[112px] -rotate-2", bg: "linear-gradient(140deg,#1F1F1F,#4F4D4D 55%,#D2FFCF 140%)" },
];
export default function NapHero({ firstName = "Onofrio", lastName = "Napolitano", role = "Creative Web Developer", place = "Based in Naples" }: NapHeroProps) {
  const [hover, setHover] = useState(false);
  return (
    <section className="relative flex min-h-[760px] w-full flex-col justify-between overflow-hidden bg-[#EEEEEE] px-[16px] py-[24px] text-[#1F1F1F] md:px-[40px]" style={{ fontFamily: "Grotesk, Helvetica, Arial, sans-serif" }}>
      <div aria-hidden className="absolute inset-0 opacity-60" style={{ backgroundImage: "radial-gradient(#D9D9D9 1.2px, transparent 1.2px)", backgroundSize: "26px 26px" }} />
      <div aria-hidden className="absolute left-1/2 top-1/2 size-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D9D9D9] opacity-50 blur-[90px]" />
      {TILES.map((t, i) => <div key={i} aria-hidden className={"absolute hidden shadow-xl md:block " + t.cls} style={{ background: t.bg }} />)}
      <div className="relative flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#4F4D4D]" style={{ fontFamily: "'Grotesk Mono', ui-monospace, monospace" }}>
        <span>Welcome</span><span>WebGL &amp; Motion</span>
      </div>
      <div className="relative text-center" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <h1 className="text-[clamp(52px,11vw,168px)] font-light uppercase leading-[0.95] tracking-[-0.02em]" style={{ fontFamily: "Futurist, Grotesk, Helvetica, Arial, sans-serif" }}>
          <span className="block">{firstName}</span>
          <span className={"block transition-colors duration-500 " + (hover ? "text-[#000000]" : "text-[#9F9C9C]")}>{lastName}</span>
        </h1>
        <p className="mt-[18px] text-[13px] uppercase tracking-[0.28em] text-[#4F4D4D]">Creative Dev</p>
      </div>
      <div className="relative flex flex-wrap items-end justify-between gap-[16px]">
        <div><p className="text-[15px] font-medium">{role}</p><p className="text-[13px] text-[#9F9C9C]">{place}</p></div>
        <span className="grid size-[52px] place-items-center rounded-full border border-[#D9D9D9] bg-[#FFFFFF]"><ArrowDown size={18} /></span>
        <a href="#" className="flex items-center gap-[8px] rounded-full bg-[#FFFFFF] py-[8px] pl-[18px] pr-[8px] text-[11px] font-semibold uppercase tracking-[0.18em] shadow-sm transition hover:bg-[#D2FFCF]">Contact me<span className="grid size-[34px] place-items-center rounded-full bg-[#1F1F1F] text-[#FFFFFF]"><ArrowUpRight size={16} /></span></a>
      </div>
    </section>
  );
}
