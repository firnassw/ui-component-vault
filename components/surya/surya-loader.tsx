import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface SuryaLoaderProps { name?: string; status?: string; }

export default function SuryaLoader({ name = "SA", status = "Loading portfolio" }: SuryaLoaderProps) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setProgress(p => (p >= 100 ? 0 : p + 4)), 90);
    return () => clearInterval(id);
  }, []);
  return (
    <section style={{fontFamily:"'Plakat Grotesk','Arial Narrow',Arial,sans-serif"}} className="relative flex min-h-[560px] flex-col justify-between overflow-hidden bg-[#000000] px-5 py-6 text-[#FFFFFF] sm:px-8">
      <div className="flex items-start justify-between text-[11px] font-bold uppercase tracking-[0.08em]">
        <span>Portfolio</span><span className="text-[#75FE4F]">©2026</span>
      </div>
      <div className="text-center">
        <div className="text-[clamp(120px,26vw,320px)] font-bold leading-[0.78] tracking-[-0.04em]">{name}</div>
        <p className="mt-6 flex items-center justify-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em]">{status} <ArrowUpRight size={14} className="text-[#75FE4F]" /></p>
      </div>
      <div>
        <div className="mb-3 flex justify-between text-[12px] font-bold uppercase"><span>Entering</span><span>{progress}%</span></div>
        <div className="h-[6px] bg-[#FFFFFF]/15"><div className="h-full bg-[#75FE4F] transition-all duration-100" style={{width: `${progress}%`}} /></div>
      </div>
    </section>
  );
}
