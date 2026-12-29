import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

interface VonderPrescriptionProps { title?: string; ctaLabel?: string; }

const STEPS = [
  { n: "01", t: "Choose your frame", d: "Antwerp, Basel or Oslo — in the colour you will actually wear every day." },
  { n: "02", t: "Share your prescription", d: "Upload a photo of your current prescription, or enter it in under two minutes." },
  { n: "03", t: "We verify it", d: "A licensed optician checks every value and confirms with you before glazing." },
  { n: "04", t: "Lenses are made", d: "Single vision, progressives or Transitions® — cut and fitted to your frame." },
  { n: "05", t: "Wear them home", d: "Delivered fitted and calibrated. Thirty days to change your mind, free." },
];

export default function VonderPrescription({ title = "Prescription made simple", ctaLabel = "How it works" }: VonderPrescriptionProps) {
  const [done, setDone] = useState(2);
  return (
    <section style={{ fontFamily: "'Zalando Sans',Helvetica,Arial,sans-serif" }} className="bg-[#EFEEE9] px-4 py-20 text-[#0F0F0F] md:px-6 md:py-32">
      <div className="mx-auto max-w-[1440px]">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#0F0F0F]/50">10 — Prescription</p>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-8">
          <h2 style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="max-w-[820px] text-[clamp(42px,6vw,88px)] leading-[0.98]">
            {title.replace(" made simple","")} <em className="italic">made simple</em>
          </h2>
          <a href="#" className="flex items-center gap-2 rounded-full bg-[#0F0F0F] px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#EFEEE9] transition hover:bg-[#0034DE]">
            {ctaLabel} <ArrowRight size={15} />
          </a>
        </div>
        <div className="mt-14 h-[3px] bg-[#E0E0E0]">
          <div className="h-full bg-[#0034DE] transition-all duration-500" style={{ width: `${((done + 1) / STEPS.length) * 100}%` }} />
        </div>
        <div className="grid md:grid-cols-5">
          {STEPS.map((s, i) => (
            <button key={s.n} onClick={() => setDone(i)} className={`border-t-0 p-7 text-left transition md:min-h-[320px] md:p-8 ${i <= done ? "bg-[#161616] text-[#EFEEE9]" : "bg-transparent hover:bg-[#F3F3F3]"} ${i > 0 ? "border-l border-[#E0E0E0]" : ""}`}>
              <span className="flex items-center justify-between">
                <span style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="text-[44px] leading-none">{s.n}</span>
                {i < done && <span className="grid h-8 w-8 place-items-center rounded-full bg-[#0034DE] text-[#EFEEE9]"><Check size={15} /></span>}
              </span>
              <span style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="mt-12 block text-[26px] leading-[1.1]">{s.t}</span>
              <span className={`mt-4 block text-[15px] leading-[1.65] ${i <= done ? "text-[#EFEEE9]/70" : "text-[#0F0F0F]/60"}`}>{s.d}</span>
            </button>
          ))}
        </div>
        <p className="mt-8 text-[14px] text-[#0F0F0F]/55">Step {done + 1} of 5 — tap a step to preview the journey. Most prescriptions ship within 7–10 days.</p>
      </div>
    </section>
  );
}
