import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
export interface OveayIntroProps { brand?: string; projectName?: string; }
export default function OveayIntro({ brand = "Mara Voss", projectName = "Neon District" }: OveayIntroProps) {
  const [phase, setPhase] = useState(0);
  const [run, setRun] = useState(0);
  useEffect(() => {
    setPhase(0);
    const a = setTimeout(() => setPhase(1), 800);
    const b = setTimeout(() => setPhase(2), 1900);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [run]);
  const shown = phase === 2;
  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden bg-[#000000] text-[#FFFFFF]" style={{fontFamily:"Inter,'Suisse Intl',system-ui,sans-serif"}}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(255,255,255,0.16),transparent_55%),linear-gradient(180deg,#0A0A0A,#000000_70%)]" />
      <svg className="absolute inset-x-0 bottom-0 h-[46%] w-full text-[#FFFFFF] opacity-[0.08]" viewBox="0 0 1440 420" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 420 L0 300 L180 210 L340 280 L520 150 L700 250 L880 120 L1060 240 L1240 170 L1440 260 L1440 420 Z" /></svg>
      <span className="absolute left-[7px] top-[7px] text-[clamp(9px,2.2vw,26px)] font-semibold uppercase leading-[0.9] tracking-[-0.05em] transition-opacity duration-300" style={{ opacity: shown ? 1 : 0 }}>{projectName}</span>
      <nav className="absolute right-[7px] top-[7px] flex gap-[5px] text-[clamp(9px,2.2vw,26px)] font-semibold uppercase leading-[0.9] tracking-[-0.05em] transition-opacity duration-300 md:gap-[10px]" style={{ opacity: shown ? 1 : 0 }}><span>Works</span><span>About</span><span>Contact</span></nav>
      <h1 className="absolute left-1/2 z-10 whitespace-nowrap text-[clamp(9px,2.2vw,26px)] font-semibold uppercase leading-[0.9] tracking-[-0.05em]" style={{ top: phase === 0 ? "50%" : "7px", transform: phase === 0 ? "translate(-50%,-50%)" : "translateX(-50%)", transition: phase === 0 ? "none" : "top 1s ease, transform 1s ease" }}>{brand}</h1>
      <span className="absolute bottom-[7px] right-[7px] text-[10px] font-semibold uppercase leading-[0.9] tracking-[-0.05em] transition-opacity duration-300 md:left-1/2 md:right-auto md:-translate-x-1/2" style={{ opacity: shown ? 1 : 0 }}>All Rights Reserved</span>
      <button onClick={() => setRun(run + 1)} className="absolute bottom-[28px] left-1/2 flex -translate-x-1/2 items-center gap-[6px] rounded-full border border-[#FFFFFF]/25 px-[14px] py-[7px] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FFFFFF]/80 transition hover:border-[#FFFFFF] hover:text-[#FFFFFF]"><RotateCcw size={13} /> Replay intro</button>
    </section>
  );
}
