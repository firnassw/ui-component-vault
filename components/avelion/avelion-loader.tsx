// Avelion Loader — clean-room rebuild; dark loading screen with gold droplet and progress.
import { useEffect, useState } from "react";
import { Droplet, Volume2 } from "lucide-react";
export type AvelionLoaderProps = { brand?: string; note?: string };
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const SERIF = "'Cormorant Garamond', Georgia, serif";
export default function AvelionLoader({ brand = "AVELION", note = "Best experienced with sound" }: AvelionLoaderProps) {
  const [progress, setProgress] = useState(0);
  useEffect(() => { const t = setInterval(() => setProgress(p => (p >= 100 ? 0 : p + 4)), 90); return () => clearInterval(t); }, []);
  return (
    <section className="flex min-h-[640px] flex-col items-center justify-between bg-[#0D0906] px-5 py-10 text-[#F5F4F1] sm:px-10" style={{ fontFamily: MONO }}>
      <p className="text-[11px] uppercase tracking-[0.35em] text-[#C9A44D]">Made in Switzerland</p>
      <div className="flex flex-col items-center text-center">
        <span className="relative grid h-28 w-28 place-items-center">
          <span className="absolute inset-0 rounded-full border border-[#C9A44D]/30" />
          <span className="absolute inset-3 rounded-full border border-dashed border-[#E8C874]/40" />
          <Droplet className="h-10 w-10 text-[#E8C874]" fill="#C9A44D" />
        </span>
        <h2 style={{ fontFamily: SERIF }} className="mt-8 text-[clamp(40px,7vw,72px)] leading-none tracking-[0.18em] text-[#F3DFA2]">{brand}</h2>
        <p className="mt-4 text-[12px] uppercase tracking-[0.3em] text-[#F5F4F1]/60">Loading experience</p>
        <p className="mt-6 text-[56px] font-light leading-none text-[#F5F4F1]">{progress}<span className="text-[24px] text-[#C9A44D]">%</span></p>
        <div className="mt-6 h-px w-[280px] max-w-[80vw] bg-[#F5F4F1]/15"><div className="h-px bg-[#E8C874] transition-all duration-150" style={{ width: progress + "%" }} /></div>
      </div>
      <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-[#F5F4F1]/50"><Volume2 className="h-4 w-4 text-[#C9A44D]" />{note}</p>
    </section>
  );
}
