import { useState } from "react";
import { ArrowUp, BellOff, Lightbulb, NotebookPen } from "lucide-react";

interface VonderPresenceProps { title?: string; promptPlaceholder?: string; }

const CARDS = [
  { icon: BellOff, t: "Anticipate", d: "Leave in twelve minutes and you will still make it. Said once, quietly — then silence." },
  { icon: Lightbulb, t: "Insights", d: "You think best on morning walks. Your weekly reflection noticed before you did." },
  { icon: NotebookPen, t: "Never lose a thought", d: "Say it mid-sentence, mid-run, mid-life. It is captured, linked and waiting when you are." },
];

export default function VonderPresence({ title = "Less phone. More presence.", promptPlaceholder = "Just ask…" }: VonderPresenceProps) {
  const [q, setQ] = useState("");
  const [answer, setAnswer] = useState("Your 11:00 moved to 11:30. Laura sent the draft — want the two-line version?");
  return (
    <section style={{ fontFamily: "'Zalando Sans',Helvetica,Arial,sans-serif" }} className="bg-[#F3F3F3] px-4 py-20 text-[#0F0F0F] md:px-6 md:py-32">
      <div className="mx-auto max-w-[1440px]">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#0F0F0F]/50">07 — Presence</p>
        <h2 style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="mt-6 text-[clamp(42px,6vw,88px)] leading-[0.98]">
          {title.split(". ")[0]}. <em className="italic">{title.split(". ")[1] ?? ""}</em>
        </h2>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {CARDS.map((c, i) => (
            <article key={c.t} className={`p-8 md:p-10 ${i === 1 ? "bg-[#0034DE] text-[#EFEEE9]" : "bg-[#EFEEE9]"}`}>
              <c.icon size={28} strokeWidth={1.5} />
              <h3 style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="mt-16 text-[34px] leading-none">{c.t}</h3>
              <p className={`mt-4 text-[16px] leading-[1.65] ${i === 1 ? "text-[#EFEEE9]/80" : "text-[#0F0F0F]/65"}`}>{c.d}</p>
            </article>
          ))}
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          <div className="bg-[#161616] p-8 text-[#EFEEE9] md:p-12 lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#EFEEE9]/50">A feed that knows you</p>
            <div className="mt-8 space-y-0">
              {[["07:00", "Morning brief — 3 things, 40 seconds"], ["09:12", "Laura replied. Deadline confirmed."], ["12:40", "Idea captured: 'quiet launch, loud craft'"]].map(([t, x]) => (
                <div key={t} className="flex gap-6 border-t border-[#EFEEE9]/15 py-5">
                  <span className="text-[13px] text-[#EFEEE9]/50">{t}</span>
                  <p style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="text-[clamp(20px,2.4vw,28px)] italic leading-[1.2]">{x}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col bg-[#EFEEE9] p-8 md:p-12 lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#0F0F0F]/50">Just ask</p>
            <div className="mt-8 flex gap-3">
              <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[#0034DE]" />
              <p className="text-[17px] leading-[1.65] text-[#0F0F0F]/80">{answer}</p>
            </div>
            <form className="mt-auto flex items-center gap-3 border-b border-[#0F0F0F] pb-3 pt-14"
              onSubmit={(e) => { e.preventDefault(); if (q.trim()) { setAnswer(`Noted: “${q.trim()}” — saved to your memory graph.`); setQ(""); } }}>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={promptPlaceholder}
                className="w-full bg-transparent text-[18px] outline-none placeholder:text-[#0F0F0F]/40" />
              <button aria-label="Ask" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#0F0F0F] text-[#EFEEE9] transition hover:bg-[#0034DE]"><ArrowUp size={18} /></button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
