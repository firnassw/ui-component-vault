import { useEffect, useState } from "react";
import { LoaderCircle } from "lucide-react";
export interface NapLoaderProps { label?: string; name?: string; role?: string; }
export default function NapLoader({ label = "Loading experience", name = "Onofrio Napolitano", role = "Creative developer" }: NapLoaderProps) {
  const [pct, setPct] = useState(0);
  useEffect(() => { const t = setInterval(() => setPct(p => Math.min(100, p + 4)), 60); return () => clearInterval(t); }, []);
  return (
    <section className="relative flex min-h-[640px] w-full flex-col justify-between overflow-hidden bg-[#000000] px-[16px] py-[24px] text-[#EEEEEE] md:px-[40px]" style={{ fontFamily: "Grotesk, Helvetica, Arial, sans-serif" }}>
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#9F9C9C]" style={{ fontFamily: "'Grotesk Mono', ui-monospace, monospace" }}>
        <span>{label}</span><LoaderCircle size={16} className="animate-spin text-[#D2FFCF]" />
      </div>
      <div>
        <p className="text-[clamp(64px,14vw,200px)] font-light leading-none tracking-[-0.03em]" style={{ fontFamily: "Futurist, Grotesk, Helvetica, Arial, sans-serif" }}>{pct}<span className="text-[#4F4D4D]">%</span></p>
        <div className="mt-[24px] h-[2px] w-full bg-[#1F1F1F]"><div className="h-full bg-[#D2FFCF] transition-all duration-150" style={{ width: pct + "%" }} /></div>
        <div className="mt-[20px] flex flex-wrap items-end justify-between gap-[12px]">
          <h2 className="text-[28px] leading-tight md:text-[40px]" style={{ fontFamily: "Futurist, Grotesk, Helvetica, Arial, sans-serif" }}>{name}</h2>
          <p className="text-[13px] uppercase tracking-[0.16em] text-[#9F9C9C]">{role}</p>
        </div>
      </div>
      <p className="text-[11px] text-[#4F4D4D]" style={{ fontFamily: "'Grotesk Mono', ui-monospace, monospace" }}>0% — 100% · WebGL &amp; motion</p>
    </section>
  );
}
