// Loopsii Hero — clean-room rebuild of the Loopsii hero with rotating word and dashboard mockup cards.

import { useEffect, useState } from "react";
import { ArrowRight, Check, Clock3, FileText, MessageSquare, Play, Receipt, Timer } from "lucide-react";

export type LoopsiiHeroProps = {
  words?: string[];
  subline?: string;
  ctaLabel?: string;
  note?: string;
};

const FONT = "Saans, Inter, Helvetica, Arial, sans-serif";
const MONO = "'Geist Mono', ui-monospace, SFMono-Regular, monospace";
const HAND = "Caveat, cursive";

const CHIPS = [
  { icon: FileText, label: "Edits", bg: "#F6D0C7" },
  { icon: Clock3, label: "Time management", bg: "#D0E5F2" },
  { icon: MessageSquare, label: "Communication", bg: "#E2F298" },
  { icon: Receipt, label: "Invoices", bg: "#E8E8E3" },
];

export default function LoopsiiHero({
  words = ["invoices", "time tracking", "client calls", "proposals", "contracts", "follow-ups", "projects"],
  subline = "The all-in-one app for freelancers. Like a personal manager, it keeps your clients, calls, tasks and hours connected.",
  ctaLabel = "Sign up for free",
  note = "Free for 14 days · no card needed",
}: LoopsiiHeroProps) {
  const [index, setIndex] = useState(0);
  const [seconds, setSeconds] = useState(7542);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), 1900);
    return () => window.clearInterval(id);
  }, [words.length]);

  useEffect(() => {
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  const clock = [seconds / 3600, (seconds / 60) % 60, seconds % 60]
    .map((n) => String(Math.floor(n)).padStart(2, "0"))
    .join(":");

  return (
    <section style={{ fontFamily: FONT }} className="overflow-hidden rounded-[28px] bg-[#F6F6F4] px-6 pb-10 pt-14 text-[#1C1C1A] sm:px-10 sm:pt-20">
      <div className="mx-auto max-w-[920px] text-center">
        <p style={{ fontFamily: MONO }} className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#1C1C1A]/12 bg-[#FFFFFF] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#73736E]">
          <span className="h-2 w-2 rounded-full bg-[#0F6E57]" />
          The all-in-one app for freelancers
        </p>

        <h1 className="mt-7 text-[clamp(44px,8.5vw,96px)] font-semibold leading-[0.98] tracking-[-0.035em]">
          One app for
          <br />
          your{" "}
          <span key={words[index]} className="relative inline-block whitespace-nowrap rounded-[0.22em] bg-[#C4F041] px-[0.18em] pb-[0.04em]">
            {words[index]}
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-[560px] text-[17px] leading-relaxed text-[#73736E] sm:text-[19px]">{subline}</p>

        <div className="mt-8 flex flex-col items-center gap-3">
          <button type="button" className="inline-flex items-center gap-2 rounded-full bg-[#1C1C1A] px-7 py-3.5 text-[16px] font-semibold text-[#F6F6F4] transition hover:bg-[#0F6E57]">
            {ctaLabel}
            <ArrowRight className="h-4.5 w-4.5" strokeWidth={2.4} />
          </button>
          <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.16em] text-[#9E9E96]">{note}</p>
        </div>

        <ul className="mt-9 flex flex-wrap items-center justify-center gap-2">
          {CHIPS.map(({ icon: Icon, label, bg }, i) => (
            <li key={label} className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-medium" style={{ background: bg, transform: `rotate(${[-2, 1.5, -1, 2][i]}deg)` }}>
              <Icon className="h-4 w-4" strokeWidth={2.2} />
              {label}
            </li>
          ))}
        </ul>
      </div>

      {/* dashboard mockup */}
      <div className="relative mx-auto mt-14 max-w-[980px]">
        <p style={{ fontFamily: HAND }} className="absolute -top-9 right-2 z-10 rotate-3 text-[24px] text-[#0F6E57] sm:right-10">
          everything, connected ↓
        </p>
        <div className="rounded-[24px] border border-[#1C1C1A]/10 bg-[#FFFFFF] p-4 shadow-[0_32px_80px_rgba(28,28,26,0.14)] sm:p-6">
          <div className="flex items-center justify-between border-b border-[#E8E8E3] pb-4">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#F6D0C7]" />
              <span className="h-3 w-3 rounded-full bg-[#E2F298]" />
              <span className="h-3 w-3 rounded-full bg-[#D0E5F2]" />
            </div>
            <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.16em] text-[#9E9E96]">Dashboard · Tuesday</p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1C1A] px-3 py-1.5 text-[12px] font-semibold text-[#C4F041]">
              <Timer className="h-3.5 w-3.5" /> {clock}
            </span>
          </div>

          <div className="grid gap-4 pt-5 md:grid-cols-3">
            <article className="rounded-[18px] bg-[#1C1C1A] p-5 text-[#F6F6F4]">
              <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.16em] text-[#9E9E96]">Money</p>
              <p className="mt-3 text-[34px] font-semibold leading-none tracking-[-0.02em]">$4,250</p>
              <p className="mt-2 text-[13px] text-[#9E9E96]">paid this month · 6 invoices</p>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#F6F6F4]/15">
                <div className="h-full w-[71%] rounded-full bg-[#C4F041]" />
              </div>
              <p className="mt-2.5 text-[12px] text-[#E2F298]">71% of your $6,000 goal</p>
            </article>

            <article className="rounded-[18px] border border-[#E8E8E3] bg-[#F6F6F4] p-5">
              <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.16em] text-[#73736E]">Feedback</p>
              <ul className="mt-4 space-y-3.5 text-[14px] leading-snug">
                <li className="flex gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D0E5F2] text-[11px] font-bold">NS</span>
                  <span><strong className="font-semibold">Northwind Studio</strong> left 2 comments on Homepage v2</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#C4F041] text-[#1C1C1A]"><Check className="h-4 w-4" strokeWidth={3} /></span>
                  <span>Timeline approved — kickoff moved to Monday</span>
                </li>
              </ul>
            </article>

            <article className="rounded-[18px] border border-[#E8E8E3] bg-[#F6F6F4] p-5">
              <div className="flex items-center justify-between">
                <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.16em] text-[#73736E]">Next call</p>
                <span className="rounded-full bg-[#F6D0C7] px-2 py-0.5 text-[11px] font-semibold">in 25 min</span>
              </div>
              <p className="mt-4 text-[16px] font-semibold leading-snug">Discovery — pricing page scope</p>
              <p className="mt-1 text-[13px] text-[#73736E]">Brief ready · 3 open tasks attached</p>
              <button type="button" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#C4F041] px-4 py-2 text-[13px] font-semibold text-[#1C1C1A]">
                <Play className="h-3.5 w-3.5" strokeWidth={2.6} /> Record, no bot
              </button>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
