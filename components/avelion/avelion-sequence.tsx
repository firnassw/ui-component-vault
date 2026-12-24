// Avelion Sequence — clean-room rebuild; chapter 02 editorial statement with strand visual.
import { useState } from "react";
import { ArrowUpRight, FlaskConical } from "lucide-react";
export type AvelionSequenceProps = { chapter?: string; body?: string };
const SANS = "'IBM Plex Sans', Arial, Helvetica, sans-serif";
const SERIF = "'Cormorant Garamond', Georgia, serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const STEPS = ["Distill", "Formulate", "Deliver", "Repeat daily"];
export default function AvelionSequence({ chapter = "02 — Sequence", body = "Advanced health concepts, distilled into purposeful, beautifully simple daily rituals — designed to support performance, resilience and longevity." }: AvelionSequenceProps) {
  const [step, setStep] = useState(0);
  return (
    <section className="bg-[#120D09] text-[#F5F4F1]" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <p style={{ fontFamily: MONO }} className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-[#C9A44D]"><FlaskConical className="h-4 w-4" />{chapter}</p>
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <h2 className="text-[clamp(44px,6vw,84px)] font-medium leading-[1.04] tracking-[-0.02em] lg:col-span-7">From <span style={{ fontFamily: SERIF }} className="italic text-[#E8C874]">science</span><br />to daily use.</h2>
          <div className="lg:col-span-5">
            <p className="text-[18px] leading-[1.65] text-[#F5F4F1]/70">{body}</p>
            <a href="#" className="mt-8 inline-flex items-center gap-2 border-b border-[#C9A44D] pb-1 text-[15px] text-[#F3DFA2]">Inside the drop <ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </div>
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-[#F5F4F1]/10 bg-[#F5F4F1]/10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <button key={s} onClick={() => setStep(i)} className={"p-7 text-left transition " + (step === i ? "bg-[#21170E]" : "bg-[#181109] hover:bg-[#21170E]")}>
              <span style={{ fontFamily: MONO }} className="text-[11px] tracking-[0.3em] text-[#C9A44D]">0{i + 1}</span>
              <span className="mt-10 block text-[24px] font-medium">{s}</span>
              <span className={"mt-4 block h-0.5 w-10 " + (step === i ? "bg-[#E8C874]" : "bg-[#F5F4F1]/20")} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
