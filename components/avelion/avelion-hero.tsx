// Avelion Hero — clean-room rebuild; gold particle droplet with orbit labels on near-black.
import { useState } from "react";
import { ArrowDown, Plus } from "lucide-react";
export type AvelionHeroProps = { eyebrow?: string; subline?: string };
const SANS = "'IBM Plex Sans', Arial, Helvetica, sans-serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const ORBITS = ["Essentials", "Performance", "Longevity"];
export default function AvelionHero({ eyebrow = "Longevity Science · Swiss Engineered", subline = "Precision nutrition. Modern delivery. Everyday performance." }: AvelionHeroProps) {
  const [orbit, setOrbit] = useState(0);
  return (
    <section className="relative overflow-hidden bg-[#0D0906] text-[#F5F4F1]" style={{ fontFamily: SANS }}>
      <div aria-hidden className="pointer-events-none absolute right-[-10%] top-[-20%] h-[720px] w-[720px] rounded-full opacity-60" style={{ background: "radial-gradient(circle, #8A6B25 0%, #21170E 45%, transparent 70%)" }} />
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-2 lg:px-12 lg:pb-28 lg:pt-24">
        <div>
          <p style={{ fontFamily: MONO }} className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-[#E8C874]"><Plus className="h-3.5 w-3.5 text-[#C9A44D]" />{eyebrow}</p>
          <h1 className="mt-8 text-[clamp(52px,7.5vw,104px)] font-medium leading-[1.02] tracking-[-0.02em]">What if<br />a <span className="text-[#C9A44D]">droplet</span> could<br />do more?</h1>
          <p className="mt-8 max-w-[420px] text-[19px] leading-[1.55] text-[#F5F4F1]/70">{subline}</p>
          <div className="mt-10 flex flex-wrap gap-2">
            {ORBITS.map((o, i) => <button key={o} onClick={() => setOrbit(i)} style={{ fontFamily: MONO }} className={"rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition " + (orbit === i ? "border-[#E8C874] bg-[#E8C874] text-[#0D0906]" : "border-[#F5F4F1]/25 text-[#F5F4F1]/80 hover:border-[#C9A44D]")}>{o}</button>)}
          </div>
          <p style={{ fontFamily: MONO }} className="mt-12 flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-[#F5F4F1]/50"><ArrowDown className="h-4 w-4 text-[#C9A44D]" />01 / 08 — Strand</p>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px]">
          <svg viewBox="0 0 400 500" className="h-full w-full" role="img" aria-label="Golden droplet">
            <defs><radialGradient id="av-drop" cx="50%" cy="65%" r="65%"><stop offset="0%" stopColor="#E8C874" /><stop offset="55%" stopColor="#C9A44D" /><stop offset="100%" stopColor="#8A6B25" /></radialGradient></defs>
            <path d="M200 18 C200 18 352 238 352 340 a152 152 0 1 1 -304 0 C48 238 200 18 200 18Z" fill="url(#av-drop)" opacity="0.92" />
            <path d="M200 18 C200 18 352 238 352 340 a152 152 0 1 1 -304 0 C48 238 200 18 200 18Z" fill="none" stroke="#F3DFA2" strokeWidth="1.5" />
            {Array.from({ length: 90 }).map((_, i) => <circle key={i} cx={90 + ((i * 47) % 220)} cy={150 + ((i * 61) % 300)} r={i % 5 === 0 ? 2.2 : 1.1} fill="#FFF6DC" opacity={0.35 + (i % 6) / 10} />)}
            <ellipse cx="200" cy="350" rx="196" ry="58" fill="none" stroke="#C9A44D" strokeWidth="1" transform="rotate(-8 200 350)" />
            <ellipse cx="200" cy="350" rx="196" ry="58" fill="none" stroke="#E8C874" strokeWidth="1" opacity="0.6" transform="rotate(10 200 350)" />
          </svg>
          <span style={{ fontFamily: MONO }} className="absolute left-0 top-[46%] text-[11px] uppercase tracking-[0.35em] text-[#F3DFA2]">{ORBITS[orbit]} ●</span>
        </div>
      </div>
    </section>
  );
}
