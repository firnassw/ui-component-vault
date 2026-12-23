// Loopsii Included — clean-room rebuild of "Everything you need, at every project stage".

import { useState } from "react";
import { CalendarRange, FileSignature, FileText, FolderCheck, Handshake, Mic, Receipt, Sparkles, Timer, Users, Video, Wallet } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type LoopsiiIncludedProps = {
  heading?: string;
  initialStage?: string;
};

const FONT = "Saans, Inter, Helvetica, Arial, sans-serif";
const MONO = "'Geist Mono', ui-monospace, SFMono-Regular, monospace";

type Item = { icon: LucideIcon; name: string; desc: string; soon?: boolean };
type Stage = { name: string; tagline: string; bg: string; items: Item[] };

const STAGES: Stage[] = [
  {
    name: "Negotiation",
    tagline: "Turn a conversation into a project",
    bg: "#E2F298",
    items: [
      { icon: Users, name: "Clients & projects", desc: "Every client and project, organised by stage." },
      { icon: FileText, name: "Proposal builder", desc: "Proposals with line-item estimates, built from templates." },
      { icon: FileSignature, name: "Agreements", desc: "Contracts clients sign in the browser, with an audit trail." },
      { icon: Handshake, name: "Client portal", desc: "One place where clients follow progress and approve work." },
    ],
  },
  {
    name: "Working",
    tagline: "Keep every project moving",
    bg: "#D0E5F2",
    items: [
      { icon: Video, name: "Screen recordings", desc: "Recordings with a link, transcript and summary." },
      { icon: Sparkles, name: "Ask Loopsii", desc: "Answers from every call, doc and project." },
      { icon: Mic, name: "AI Meeting Assistant", desc: "Records any call, no bot. Then notes and suggested tasks." },
      { icon: Timer, name: "Time tracking", desc: "Timer and timesheets, tied to projects and tasks." },
      { icon: CalendarRange, name: "Gantt timeline & milestones", desc: "Visual schedule sized for solo work, not 50-person teams." },
      { icon: Mic, name: "Dictation", desc: "Hold a key, talk, and clean text appears in any app." },
    ],
  },
  {
    name: "Closure",
    tagline: "Wrap up, deliver, and get paid",
    bg: "#F6D0C7",
    items: [
      { icon: FileText, name: "Time reports", desc: "Summary and detailed reports, exported to PDF or CSV." },
      { icon: Receipt, name: "Invoices", desc: "Invoices from tracked time, exported as PDF." },
      { icon: FolderCheck, name: "Deliverables page", desc: "Final files with versions, shared in the client portal." },
    ],
  },
  {
    name: "Planning",
    tagline: "Know what's coming next",
    bg: "#E8E8E3",
    items: [
      { icon: FileText, name: "Pre-meeting briefs", desc: "A recap of past calls and open tasks before each meeting." },
      { icon: Handshake, name: "Pipeline", desc: "Deals by stage, with the odds of closing.", soon: true },
      { icon: Wallet, name: "Income goals", desc: "Paid, awaiting and pipeline income against a monthly goal.", soon: true },
      { icon: CalendarRange, name: "Capacity check", desc: "Hours booked against hours available, week by week.", soon: true },
    ],
  },
];

export default function LoopsiiIncluded({
  heading = "Everything you need, at every project stage.",
  initialStage = "Negotiation",
}: LoopsiiIncludedProps) {
  const [active, setActive] = useState(initialStage);

  return (
    <section style={{ fontFamily: FONT }} className="overflow-hidden rounded-[28px] bg-[#F6F6F4] px-6 py-14 text-[#1C1C1A] sm:px-10 sm:py-20">
      <p style={{ fontFamily: MONO }} className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#73736E]">What's included</p>
      <h2 className="mt-4 max-w-[720px] text-[clamp(34px,5.5vw,60px)] font-semibold leading-[1.04] tracking-[-0.03em]">{heading}</h2>

      <div className="mt-9 flex flex-wrap gap-2" role="tablist" aria-label="Project stages">
        {STAGES.map((stage, i) => (
          <button
            key={stage.name}
            type="button"
            role="tab"
            aria-selected={active === stage.name}
            onClick={() => setActive(stage.name)}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-semibold transition ${active === stage.name ? "bg-[#1C1C1A] text-[#C4F041]" : "border border-[#1C1C1A]/12 bg-[#FFFFFF] text-[#73736E] hover:text-[#1C1C1A]"}`}
          >
            <span style={{ fontFamily: MONO }} className="text-[11px] opacity-70">0{i + 1}</span>
            {stage.name}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {STAGES.map((stage) => {
          const isActive = active === stage.name;
          return (
            <article
              key={stage.name}
              className={`rounded-[24px] border p-6 transition sm:p-8 ${isActive ? "border-[#1C1C1A] bg-[#FFFFFF] shadow-[0_24px_60px_rgba(28,28,26,0.12)]" : "border-[#E8E8E3] bg-[#FFFFFF]/60"}`}
            >
              <header className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-[24px] font-semibold tracking-[-0.02em]">{stage.name}</h3>
                  <p className="mt-1 text-[15px] text-[#73736E]">{stage.tagline}</p>
                </div>
                <span className="rounded-full px-3 py-1 text-[12px] font-bold" style={{ background: stage.bg }}>
                  {stage.items.length} tools
                </span>
              </header>

              <ul className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                {stage.items.map(({ icon: Icon, name, desc, soon }) => (
                  <li key={name} className="flex gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px]" style={{ background: stage.bg }}>
                      <Icon className="h-5 w-5" strokeWidth={2.1} />
                    </span>
                    <div>
                      <p className="flex flex-wrap items-center gap-2 text-[15px] font-semibold leading-snug">
                        {name}
                        {soon && (
                          <span style={{ fontFamily: MONO }} className="rounded-full bg-[#1C1C1A] px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.12em] text-[#C4F041]">
                            Up next
                          </span>
                        )}
                      </p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#73736E]">{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
