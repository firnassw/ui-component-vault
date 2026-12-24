// Avelion Ticker — clean-room rebuild; gold claims marquee band.
import { useState } from "react";
import { Pause, Play, Sparkle } from "lucide-react";
export type AvelionTickerProps = { claims?: string[] };
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const DEFAULT = ["Highly bioavailable", "Scientifically founded", "Built for longevity", "Swiss engineered", "Premium quality"];
export default function AvelionTicker({ claims = DEFAULT }: AvelionTickerProps) {
  const [playing, setPlaying] = useState(true);
  const row = [...claims, ...claims];
  return (
    <section className="overflow-hidden border-y border-[#C9A44D]/30 bg-[#C9A44D] text-[#0D0906]" style={{ fontFamily: MONO }}>
      <div className="flex items-center">
        <div className="flex shrink-0 items-center gap-8 whitespace-nowrap py-4 pr-8" style={{ animation: playing ? "av-marquee 22s linear infinite" : "none" }}>
          {row.map((c, i) => <span key={i} className="flex items-center gap-8 text-[12px] font-medium uppercase tracking-[0.25em]">{c}<Sparkle className="h-3.5 w-3.5" /></span>)}
        </div>
        <button aria-label={playing ? "Pause ticker" : "Play ticker"} onClick={() => setPlaying(!playing)} className="z-10 mr-4 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0D0906] text-[#F3DFA2]">{playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button>
      </div>
      <style>{"@keyframes av-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }"}</style>
    </section>
  );
}
