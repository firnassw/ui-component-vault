// Avelion Liquid — clean-room rebuild; chapter 07 liquid delivery visual.
import { useState } from "react";
import { Droplet, Waves } from "lucide-react";
export type AvelionLiquidProps = { chapter?: string; body?: string };
const SANS = "'IBM Plex Sans', Arial, Helvetica, sans-serif";
const SERIF = "'Cormorant Garamond', Georgia, serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
export default function AvelionLiquid({ chapter = "07 — Liquid", body = "No capsule, no tablet. A liquid, drawn up by pipette and released one millilitre at a time." }: AvelionLiquidProps) {
  const [drops, setDrops] = useState(3);
  return (
    <section className="relative overflow-hidden bg-[#181109] text-[#F5F4F1]" style={{ fontFamily: SANS }}>
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50" style={{ background: "radial-gradient(circle, #8A6B25 0%, transparent 65%)" }} />
      <div className="relative mx-auto max-w-[1100px] px-5 py-20 text-center sm:px-8 lg:py-28">
        <p style={{ fontFamily: MONO }} className="flex items-center justify-center gap-3 text-[11px] uppercase tracking-[0.3em] text-[#C9A44D]"><Waves className="h-4 w-4" />{chapter}</p>
        <h2 className="mx-auto mt-8 max-w-[820px] text-[clamp(44px,6.5vw,88px)] font-medium leading-[1.04]">Then it all<br />turns <span style={{ fontFamily: SERIF }} className="italic text-[#E8C874]">liquid.</span></h2>
        <div className="mt-12 flex items-end justify-center gap-3">
          {Array.from({ length: 7 }).map((_, i) => (
            <button key={i} aria-label={"Set drops " + (i + 1)} onClick={() => setDrops(i + 1)} className="group flex flex-col items-center gap-3">
              <Droplet className={"transition-all " + (i < drops ? "text-[#E8C874]" : "text-[#F5F4F1]/25 group-hover:text-[#C9A44D]")} style={{ width: 22 + i * 5, height: 22 + i * 5 }} fill={i < drops ? "#C9A44D" : "none"} />
              <span style={{ fontFamily: MONO }} className="text-[10px] text-[#F5F4F1]/40">{i + 1}</span>
            </button>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-[560px] text-[18px] leading-[1.65] text-[#F5F4F1]/70">{body}</p>
        <p style={{ fontFamily: MONO }} className="mt-6 text-[11px] uppercase tracking-[0.3em] text-[#F3DFA2]">{drops} drop{drops > 1 ? "s" : ""} · one measured millilitre</p>
      </div>
    </section>
  );
}
