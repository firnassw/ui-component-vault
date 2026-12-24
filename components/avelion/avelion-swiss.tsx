// Avelion Swiss — clean-room rebuild; chapter 05 Swiss made statement band.
import { useState } from "react";
import { BadgeCheck, MapPin } from "lucide-react";
export type AvelionSwissProps = { chapter?: string; body?: string };
const SANS = "'IBM Plex Sans', Arial, Helvetica, sans-serif";
const SERIF = "'Cormorant Garamond', Georgia, serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const POINTS = ["Formula", "Filling", "Quality control", "Final drop"];
export default function AvelionSwiss({ chapter = "05 — Swiss made", body = "Every bottle is produced in St. Gallen, Switzerland. Swiss standards of quality and control, from formula to final drop." }: AvelionSwissProps) {
  const [point, setPoint] = useState(0);
  return (
    <section className="relative overflow-hidden bg-[#F5F4F1] text-[#0D0906]" style={{ fontFamily: SANS }}>
      <span aria-hidden style={{ fontFamily: SERIF }} className="pointer-events-none absolute -right-6 top-2 select-none text-[clamp(160px,26vw,360px)] italic leading-none text-[#C9A44D]/15">CH</span>
      <div className="relative mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <p style={{ fontFamily: MONO }} className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-[#8A6B25]"><MapPin className="h-4 w-4" />{chapter}</p>
        <h2 className="mt-8 max-w-[900px] text-[clamp(48px,7vw,96px)] font-medium leading-[1.02]">Made in <span style={{ fontFamily: SERIF }} className="italic text-[#8A6B25]">Switzerland.</span></h2>
        <p className="mt-6 max-w-[560px] text-[18px] leading-[1.65] text-[#0D0906]/65">{body}</p>
        <div className="mt-14 flex flex-wrap gap-2">
          {POINTS.map((p, i) => <button key={p} onClick={() => setPoint(i)} className={"flex items-center gap-2 rounded-full border px-5 py-3 text-[14px] transition " + (point === i ? "border-[#0D0906] bg-[#0D0906] text-[#F3DFA2]" : "border-[#0D0906]/20 hover:border-[#8A6B25]")}><BadgeCheck className="h-4 w-4 text-[#C9A44D]" />{p}</button>)}
        </div>
        <p style={{ fontFamily: MONO }} className="mt-10 text-[11px] uppercase tracking-[0.3em] text-[#0D0906]/45">St. Gallen · 47.42° N, 9.37° E · Step 0{point + 1} / 04</p>
      </div>
    </section>
  );
}
