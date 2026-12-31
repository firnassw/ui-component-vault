import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
export interface NapSliderProps { label?: string; cta?: string; }
const PROJECTS = [
  { name: "Nava Press", tag: "Editorial platform", bg: "linear-gradient(150deg,#1F1F1F,#4F4D4D 60%,#9F9C9C)" },
  { name: "Studio North", tag: "WebGL showcase", bg: "radial-gradient(circle at 70% 20%,#D2FFCF,#9F9C9C 45%,#1F1F1F)" },
  { name: "Casa Lume", tag: "E-commerce motion", bg: "linear-gradient(200deg,#D9D9D9,#4F4D4D 70%,#000000)" },
  { name: "Orbital", tag: "Interactive 3D", bg: "radial-gradient(circle at 30% 80%,#EEEEEE,#4F4D4D 55%,#000000)" },
  { name: "Field Notes", tag: "Gallery experience", bg: "linear-gradient(120deg,#9F9C9C,#1F1F1F 65%)" },
];
export default function NapSlider({ label = "Selected work", cta = "View project" }: NapSliderProps) {
  const [i, setI] = useState(0);
  const p = PROJECTS[i];
  const move = (d: number) => setI((i + d + PROJECTS.length) % PROJECTS.length);
  return (
    <section className="relative w-full overflow-hidden bg-[#EEEEEE] px-[16px] py-[56px] text-[#1F1F1F] md:px-[40px] md:py-[80px]" style={{ fontFamily: "Grotesk, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#4F4D4D]" style={{ fontFamily: "'Grotesk Mono', ui-monospace, monospace" }}>
          <span>{label}</span><span>{String(i + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}</span>
        </div>
        <div className="relative mt-[28px] overflow-hidden rounded-[8px] shadow-2xl" style={{ background: p.bg }}>
          <div className="flex min-h-[460px] flex-col justify-between p-[24px] text-[#FFFFFF] md:min-h-[560px] md:p-[40px]">
            <span className="w-fit rounded-full bg-[#FFFFFF]/15 px-[14px] py-[7px] text-[11px] uppercase tracking-[0.18em] backdrop-blur">{p.tag}</span>
            <div className="flex flex-wrap items-end justify-between gap-[20px]">
              <h2 className="text-[clamp(44px,8vw,120px)] font-light uppercase leading-none" style={{ fontFamily: "Futurist, Grotesk, Helvetica, Arial, sans-serif" }}>{p.name}</h2>
              <a href="#" className="flex items-center gap-[8px] rounded-full bg-[#FFFFFF] px-[20px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.16em] text-[#000000] transition hover:bg-[#D2FFCF]">{cta} <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </div>
        <div className="mt-[22px] flex items-center justify-between">
          <div className="flex gap-[6px]">{PROJECTS.map((x, j) => <button key={x.name} type="button" aria-label={"Go to " + x.name} onClick={() => setI(j)} className={"h-[3px] rounded-full transition-all " + (j === i ? "w-[44px] bg-[#1F1F1F]" : "w-[18px] bg-[#D9D9D9] hover:bg-[#9F9C9C]")} />)}</div>
          <div className="flex gap-[8px]">
            <button type="button" aria-label="Previous project" onClick={() => move(-1)} className="grid size-[48px] place-items-center rounded-full border border-[#D9D9D9] bg-[#FFFFFF] transition hover:bg-[#1F1F1F] hover:text-[#FFFFFF]"><ArrowLeft size={18} /></button>
            <button type="button" aria-label="Next project" onClick={() => move(1)} className="grid size-[48px] place-items-center rounded-full border border-[#D9D9D9] bg-[#FFFFFF] transition hover:bg-[#1F1F1F] hover:text-[#FFFFFF]"><ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
