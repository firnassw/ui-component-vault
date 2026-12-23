// Loopsii Roadmap — clean-room rebuild of "No fake launch dates" LOOP 01–04 roadmap.

import { useState } from "react";
import { Check, Clock3, RefreshCcw } from "lucide-react";

export type LoopsiiRoadmapProps = {
  heading?: string;
  loops?: { status: "Live" | "Up Next"; items: string[] }[];
};

const FONT = "Saans, Inter, Helvetica, Arial, sans-serif";
const MONO = "'Geist Mono', ui-monospace, SFMono-Regular, monospace";
const HAND = "Caveat, cursive";

export default function LoopsiiRoadmap({
  heading = "No fake launch dates. Just the actual plan.",
  loops = [
    {
      status: "Live",
      items: [
        "Clients, projects and task boards.",
        "Time tracking, timesheets and reports.",
        "Call and screen recording on Mac, Windows in beta. No bot.",
        "AI notes, tasks and search across calls.",
      ],
    },
    {
      status: "Live",
      items: [
        "Client portal for approvals and files.",
        "Estimates, proposals and agreements.",
        "Gantt timeline with milestones.",
      ],
    },
    {
      status: "Up Next",
      items: [
        "Income goals and deal pipeline.",
        "Capacity view across all projects.",
        "Change requests and scope tracking.",
      ],
    },
    {
      status: "Up Next",
      items: [
        "Windows app out of beta.",
        "Full web platform in both desktop apps.",
        "Mobile app for iOS.",
      ],
    },
  ],
}: LoopsiiRoadmapProps) {
  const [active, setActive] = useState(1);

  return (
    <section style={{ fontFamily: FONT }} className="overflow-hidden rounded-[28px] bg-[#FFFFFF] px-6 py-14 text-[#1C1C1A] sm:px-10 sm:py-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p style={{ fontFamily: MONO }} className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#73736E]">The roadmap</p>
          <h2 className="mt-4 max-w-[640px] text-[clamp(34px,5.5vw,60px)] font-semibold leading-[1.04] tracking-[-0.03em]">{heading}</h2>
        </div>
        <p style={{ fontFamily: HAND }} className="rotate-2 text-[26px] text-[#0F6E57]">shipped weekly, in public</p>
      </div>

      {/* progress track */}
      <div aria-hidden className="relative mt-14 hidden md:block">
        <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-[#E8E8E3]" />
        <div className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-[#C4F041]" style={{ width: `${(active / (loops.length - 1)) * 100}%` }} />
        <div className="relative flex justify-between">
          {loops.map((loop, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Loop ${i + 1}, ${loop.status}`}
              className={`flex h-11 w-11 items-center justify-center rounded-full border-2 text-[13px] font-bold transition ${i <= active ? "border-[#1C1C1A] bg-[#C4F041] text-[#1C1C1A]" : "border-[#E8E8E3] bg-[#FFFFFF] text-[#9E9E96] hover:border-[#9E9E96]"}`}
            >
              {loop.status === "Live" ? <Check className="h-5 w-5" strokeWidth={3} /> : `0${i + 1}`}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {loops.map((loop, i) => {
          const live = loop.status === "Live";
          const isActive = active === i;
          return (
            <article
              key={i}
              onClick={() => setActive(i)}
              className={`cursor-pointer rounded-[24px] border p-6 transition sm:p-7 ${live ? "border-[#1C1C1A] bg-[#1C1C1A] text-[#F6F6F4]" : "border-[#E8E8E3] bg-[#F6F6F4]"} ${isActive ? "shadow-[0_24px_60px_rgba(28,28,26,0.18)] ring-2 ring-[#C4F041]" : ""}`}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="leading-none">
                  <span className="block text-[52px] font-semibold tracking-[-0.04em]">0{i + 1}</span>
                  <span style={{ fontFamily: MONO }} className={`mt-1.5 block text-[11px] uppercase tracking-[0.22em] ${live ? "text-[#9E9E96]" : "text-[#73736E]"}`}>
                    Loop
                  </span>
                </p>
                <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-bold ${live ? "bg-[#C4F041] text-[#1C1C1A]" : "bg-[#E8E8E3] text-[#73736E]"}`}>
                  {live ? <RefreshCcw className="h-3.5 w-3.5" strokeWidth={2.8} /> : <Clock3 className="h-3.5 w-3.5" strokeWidth={2.6} />}
                  {loop.status}
                </span>
              </div>

              <ul className={`mt-7 space-y-3.5 border-t pt-6 ${live ? "border-[#F6F6F4]/15" : "border-[#E8E8E3]"}`}>
                {loop.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14.5px] leading-snug">
                    <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${live ? "bg-[#C4F041] text-[#1C1C1A]" : "border border-[#9E9E96] text-[#9E9E96]"}`}>
                      {live ? <Check className="h-3 w-3" strokeWidth={3.4} /> : <span className="h-1.5 w-1.5 rounded-full bg-[#9E9E96]" />}
                    </span>
                    <span className={live ? "" : "text-[#73736E]"}>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <p className="mt-10 max-w-[560px] text-[15px] leading-relaxed text-[#73736E]">
        When a loop ships, it moves to <strong className="font-semibold text-[#1C1C1A]">Live</strong> here first. No countdown timers, no "coming soon" theatre.
      </p>
    </section>
  );
}
