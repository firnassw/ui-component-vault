// Avelion Format — clean-room rebuild; chapter 03 bottle format with measured stats.
import { useState } from "react";
import { Droplets, Minus, Plus } from "lucide-react";
export type AvelionFormatProps = { chapter?: string; body?: string };
const SANS = "'IBM Plex Sans', Arial, Helvetica, sans-serif";
const SERIF = "'Cormorant Garamond', Georgia, serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
export default function AvelionFormat({ chapter = "03 — The format", body = "Every formula comes in the same 30 ml glass bottle with a calibrated pipette. One millilitre a day, taken directly or mixed into water." }: AvelionFormatProps) {
  const [servings, setServings] = useState(30);
  const stats = [{ label: "Glass bottle", value: "30", unit: "ml" }, { label: "Daily serving", value: "1", unit: "ml" }, { label: "Servings per bottle", value: String(servings), unit: "" }];
  return (
    <section className="bg-[#0D0906] text-[#F5F4F1]" style={{ fontFamily: SANS }}>
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-28">
        <div className="relative mx-auto flex h-[480px] w-full max-w-[380px] items-end justify-center">
          <div aria-hidden className="absolute bottom-0 h-[420px] w-[240px] rounded-t-[36px] rounded-b-[28px] border border-[#C9A44D]/50" style={{ background: "linear-gradient(160deg,#21170E,#120D09 60%,#8A6B25)" }} />
          <div aria-hidden className="absolute bottom-[420px] h-14 w-16 rounded-t-xl bg-[#181109] border border-[#C9A44D]/40" />
          <Droplets className="relative mb-36 h-14 w-14 text-[#E8C874]" />
          <span style={{ fontFamily: MONO }} className="absolute bottom-10 text-[11px] uppercase tracking-[0.4em] text-[#F3DFA2]">iDrops · 30 ml</span>
        </div>
        <div>
          <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.3em] text-[#C9A44D]">{chapter}</p>
          <h2 className="mt-6 text-[clamp(44px,6vw,80px)] font-medium leading-[1.04]">Two strands.<br /><span style={{ fontFamily: SERIF }} className="italic text-[#E8C874]">One measure.</span></h2>
          <p className="mt-6 max-w-[520px] text-[18px] leading-[1.65] text-[#F5F4F1]/70">{body}</p>
          <div className="mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-3xl border border-[#F5F4F1]/10 bg-[#F5F4F1]/10">
            {stats.map(s => <div key={s.label} className="bg-[#181109] p-5"><p style={{ fontFamily: MONO }} className="text-[10px] uppercase tracking-[0.2em] text-[#F5F4F1]/50">{s.label}</p><p className="mt-3 text-[40px] font-light leading-none">{s.value}<span className="ml-1 text-[16px] text-[#C9A44D]">{s.unit}</span></p></div>)}
          </div>
          <div className="mt-6 flex items-center gap-4">
            <button aria-label="Fewer servings" onClick={() => setServings(Math.max(1, servings - 1))} className="grid h-10 w-10 place-items-center rounded-full border border-[#F5F4F1]/25 hover:border-[#E8C874]"><Minus className="h-4 w-4" /></button>
            <span style={{ fontFamily: MONO }} className="text-[12px] uppercase tracking-[0.2em] text-[#F5F4F1]/60">Days of ritual</span>
            <button aria-label="More servings" onClick={() => setServings(Math.min(90, servings + 1))} className="grid h-10 w-10 place-items-center rounded-full border border-[#F5F4F1]/25 hover:border-[#E8C874]"><Plus className="h-4 w-4" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
