// Rove Purpose — clean-room rebuild; roving-with-purpose studio statement.
import { useState } from "react";
import { Compass, FlaskConical } from "lucide-react";
export type RovePurposeProps = { ctaLabel?: string };
const DISPLAY = "'RoveOrbitGallant', 'Arial Black', Arial, sans-serif";
const SANS = "Inter, Arial, Helvetica, sans-serif";
const MONO = "'Fragment Mono', ui-monospace, monospace";
const BELIEFS = ["Curiosity first", "Small team by design", "Every project, its own ecosystem"];
export default function RovePurpose({ ctaLabel = "Explore the sandbox" }: RovePurposeProps) {
  const [belief, setBelief] = useState(0);
  return (
    <section className="bg-[#1F004B] text-[#FDFAE9]" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <p style={{ fontFamily: MONO }} className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-[#53E6D3]"><Compass className="h-4 w-4" />The studio</p>
        <h2 style={{ fontFamily: DISPLAY }} className="mt-8 max-w-[1000px] text-[clamp(48px,8vw,116px)] font-black uppercase leading-[0.95]">Roving with <span className="text-[#FFABFC]">purpose</span></h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <p className="text-[20px] leading-[1.65] text-[#FDFAE9]/85">We are a small team by design — close-knit, collaborative, and deeply invested in the work we make. Great work does not come from a single style or formula. It comes from <strong className="text-[#FFC308]">curiosity</strong>.</p>
          <p className="text-[20px] leading-[1.65] text-[#FDFAE9]/85">That is why each project is treated like its own creative ecosystem, bringing together the right people, perspectives, and approaches to push the work somewhere new.</p>
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-3">
          {BELIEFS.map((b, i) => <button key={b} onClick={() => setBelief(i)} className={"rounded-full border px-5 py-3 text-[14px] font-semibold transition " + (belief === i ? "border-[#FFC308] bg-[#FFC308] text-[#1F004B]" : "border-[#FDFAE9]/30 hover:border-[#FFABFC]")}>{b}</button>)}
          <a href="#" className="ml-auto flex items-center gap-2 rounded-full bg-[#6B00FF] px-6 py-3.5 text-[14px] font-bold uppercase tracking-[0.08em] transition hover:bg-[#0099FF]"><FlaskConical className="h-4 w-4 text-[#53E6D3]" />{ctaLabel}</a>
        </div>
      </div>
    </section>
  );
}
