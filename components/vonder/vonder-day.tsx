import { useState } from "react";
import { ArrowRight, BedDouble, Briefcase, Coffee, Home, Music, Sparkles, Sun } from "lucide-react";

interface VonderDayProps { title?: string; subtitle?: string; }

const MOMENTS = [
  { n: "00", time: "07:00", label: "Morning brief", icon: Sun, q: "What matters today?", a: "Two meetings, one decision waiting, and rain after four. Your notes from yesterday are already summarised." },
  { n: "02", time: "08:15", label: "At the villa", icon: Home, q: "Where did I leave the keys?", a: "On the console by the door — you set them down at 18:42 last night." },
  { n: "04", time: "09:30", label: "Coffee", icon: Coffee, q: "Remind me of her name.", a: "Laura — partner, IP law. You last spoke about the filing deadline." },
  { n: "06", time: "11:00", label: "The meeting", icon: Briefcase, q: "Capture that decision.", a: "Saved. Launch moves to March; budget approved. Added to your weekly reflection." },
  { n: "08", time: "17:45", label: "Music", icon: Music, q: "Play something calm.", a: "Playing your evening playlist through open-ear stereo. Calls stay private." },
  { n: "10", time: "20:00", label: "Reminder", icon: Sparkles, q: "Anything I promised?", a: "Send the draft to James tonight. It is ready in your feed." },
  { n: "11", time: "23:00", label: "Bedtime", icon: BedDouble, q: "Close the day.", a: "Daily summary saved. Nothing leaves your data without you." },
];

export default function VonderDay({ title = "A day with VONDER", subtitle = "Twelve quiet moments. No screen in between." }: VonderDayProps) {
  const [sel, setSel] = useState(0);
  const m = MOMENTS[sel]; const Icon = m.icon;
  return (
    <section style={{ fontFamily: "'Zalando Sans',Helvetica,Arial,sans-serif" }} className="bg-[#161616] px-4 py-20 text-[#EFEEE9] md:px-6 md:py-32">
      <div className="mx-auto max-w-[1440px]">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#EFEEE9]/50">02 — In use</p>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <h2 style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="text-[clamp(42px,6vw,88px)] leading-[0.98]">{title}</h2>
          <p style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="text-[clamp(20px,2.4vw,30px)] italic text-[#EFEEE9]/70">{subtitle}</p>
        </div>
        <div className="mt-14 flex gap-0 overflow-x-auto border-y border-[#EFEEE9]/15">
          {Array.from({ length: 12 }, (_, i) => {
            const idx = MOMENTS.findIndex((x) => Number(x.n) === i);
            return (
              <button key={i} disabled={idx < 0} onClick={() => idx >= 0 && setSel(idx)}
                className={`min-w-[72px] flex-1 border-r border-[#EFEEE9]/10 px-2 py-5 text-center transition last:border-r-0 ${idx === sel ? "bg-[#EFEEE9] text-[#0F0F0F]" : idx >= 0 ? "hover:bg-[#1C1F21]" : "opacity-30"}`}>
                <span style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="block text-[26px]">{String(i).padStart(2, "0")}</span>
                <span className="mt-1 block text-[10px] uppercase tracking-[0.14em]">{idx >= 0 ? MOMENTS[idx].time : "·"}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-12">
          <div className="flex flex-wrap gap-2 md:col-span-5 md:flex-col md:items-start">
            {MOMENTS.map((x, i) => (
              <button key={x.n} onClick={() => setSel(i)} className={`flex items-center gap-3 rounded-full border px-5 py-3 text-[14px] transition ${i === sel ? "border-[#EFEEE9] bg-[#EFEEE9] text-[#0F0F0F]" : "border-[#EFEEE9]/25 hover:border-[#EFEEE9]"}`}>
                <x.icon size={16} /> {x.label} <span className="opacity-50">{x.time}</span>
              </button>
            ))}
          </div>
          <div className="bg-[#1C1F21] p-7 md:col-span-7 md:p-12">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#EFEEE9]/50">
              <span className="flex items-center gap-2"><Icon size={16} /> {m.label}</span><span>{m.n} / 11 — {m.time}</span>
            </div>
            <p style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="mt-10 text-[clamp(30px,4vw,54px)] italic leading-[1.08]">“{m.q}”</p>
            <div className="mt-10 flex gap-4 border-t border-[#EFEEE9]/15 pt-7">
              <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#0034DE]" />
              <p className="max-w-[560px] text-[17px] leading-[1.65] text-[#EFEEE9]/80">{m.a}</p>
            </div>
            <button onClick={() => setSel((sel + 1) % MOMENTS.length)} className="mt-10 flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] hover:opacity-60">Next moment <ArrowRight size={15} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
