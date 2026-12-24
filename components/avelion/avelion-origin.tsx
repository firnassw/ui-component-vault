// Avelion Origin — clean-room rebuild; chapter 06 three-line origin statement.
import { useState } from "react";
import { Sparkle } from "lucide-react";
export type AvelionOriginProps = { chapter?: string; note?: string };
const SANS = "'IBM Plex Sans', Arial, Helvetica, sans-serif";
const SERIF = "'Cormorant Garamond', Georgia, serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const LINES = ["Swiss engineered.", "Science inspired.", "Made for every day."];
export default function AvelionOrigin({ chapter = "06 — Origin", note = "A precision-nutrition brand from St. Gallen, Switzerland." }: AvelionOriginProps) {
  const [line, setLine] = useState(1);
  return (
    <section className="bg-[#0D0906] text-[#F5F4F1]" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <p style={{ fontFamily: MONO }} className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-[#C9A44D]"><Sparkle className="h-4 w-4" />{chapter}</p>
        <div className="mt-12 grid gap-2">
          {LINES.map((l, i) => (
            <button key={l} onMouseEnter={() => setLine(i)} onClick={() => setLine(i)} className={"text-left text-[clamp(42px,7vw,96px)] font-medium leading-[1.08] tracking-[-0.02em] transition " + (line === i ? "text-[#F5F4F1]" : "text-[#F5F4F1]/30")}>
              {i === 1 ? <span style={{ fontFamily: SERIF }} className="italic text-[#E8C874]">{l}</span> : l}
            </button>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-[#F5F4F1]/12 pt-8">
          <p className="max-w-[440px] text-[16px] leading-[1.6] text-[#F5F4F1]/60">{note}</p>
          <span style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.3em] text-[#C9A44D]">Est. St. Gallen · CH</span>
        </div>
      </div>
    </section>
  );
}
