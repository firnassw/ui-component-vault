import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
export interface OveayHeroProps { projects?: { name: string; meta: string; glow: string }[]; autoPlayMs?: number; }
const DEFAULT_PROJECTS = [
  { name: "Neon District", meta: "Music Film — 2026", glow: "radial-gradient(ellipse at 72% 30%,rgba(255,255,255,0.42),transparent 52%)" },
  { name: "Night Circuit", meta: "Commercial — 2025", glow: "radial-gradient(ellipse at 24% 36%,rgba(255,255,255,0.34),transparent 55%)" },
  { name: "Silent Coast", meta: "Documentary — 2025", glow: "radial-gradient(ellipse at 50% 18%,rgba(255,255,255,0.44),transparent 58%)" },
];
export default function OveayHero({ projects = DEFAULT_PROJECTS, autoPlayMs = 5000 }: OveayHeroProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || projects.length < 2) return;
    const id = setInterval(() => setActive((v) => (v + 1) % projects.length), autoPlayMs);
    return () => clearInterval(id);
  }, [paused, autoPlayMs, projects.length]);
  const project = projects[active];
  const step = (dir: number) => setActive((active + dir + projects.length) % projects.length);
  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden bg-[#000000] text-[#FFFFFF]" style={{fontFamily:"Inter,'Suisse Intl',system-ui,sans-serif"}} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {projects.map((p, i) => (
        <div key={p.name} className="absolute inset-0 transition-opacity duration-700" style={{ opacity: i === active ? 1 : 0, background: p.glow + ",linear-gradient(180deg,#0A0A0A,#000000 72%)" }} />
      ))}
      <svg className="absolute inset-x-0 bottom-0 h-[52%] w-full text-[#FFFFFF] opacity-[0.16]" viewBox="0 0 1440 460" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 460 L0 330 L150 240 L300 320 L470 180 L640 290 L820 150 L990 280 L1160 200 L1310 290 L1440 230 L1440 460 Z" /></svg>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.35),transparent 28%,transparent 72%,rgba(0,0,0,0.55))]" />
      <button aria-label="Next project" onClick={() => step(1)} className="absolute inset-0 z-[1] cursor-pointer" />
      <div className="pointer-events-none absolute bottom-[7px] left-[7px] z-[2] md:bottom-auto md:top-[7px]">
        <p key={project.name} className="whitespace-nowrap text-[clamp(9px,2.2vw,26px)] font-semibold uppercase leading-[0.9] tracking-[-0.05em]">{project.name}</p>
        <p className="mt-[6px] flex items-center gap-[5px] text-[10px] font-semibold uppercase tracking-[0.08em] text-[#FFFFFF]/70"><Play size={10} fill="currentColor" />{project.meta}</p>
      </div>
      <div className="absolute bottom-[7px] right-[7px] z-[2] flex items-center gap-[10px]">
        <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#FFFFFF]/70">{String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
        <div className="flex gap-[4px]">{projects.map((p, i) => (<button key={p.name} aria-label={"Show " + p.name} onClick={() => setActive(i)} className={"h-[3px] transition-all duration-300 " + (i === active ? "w-[28px] bg-[#FFFFFF]" : "w-[14px] bg-[#FFFFFF]/35 hover:bg-[#FFFFFF]/70")} />))}</div>
        <button aria-label="Previous project" onClick={() => step(-1)} className="flex h-[28px] w-[28px] items-center justify-center rounded-full border border-[#FFFFFF]/30 transition hover:border-[#FFFFFF]"><ChevronLeft size={15} /></button>
        <button aria-label="Next project" onClick={() => step(1)} className="flex h-[28px] w-[28px] items-center justify-center rounded-full border border-[#FFFFFF]/30 transition hover:border-[#FFFFFF]"><ChevronRight size={15} /></button>
      </div>
    </section>
  );
}
