// Loopsii Intro — clean-room rebuild of "What is Loopsii" with a CSS/SVG project-loop diagram.

import { useState } from "react";
import { ArrowRight, Banknote, FileSignature, MessageSquare, Receipt, Timer, Video } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type LoopsiiIntroProps = {
  eyebrow?: string;
  heading?: string;
  body?: string;
  steps?: string[];
};

const FONT = "Saans, Inter, Helvetica, Arial, sans-serif";
const MONO = "'Geist Mono', ui-monospace, SFMono-Regular, monospace";
const HAND = "Caveat, cursive";

const NODES: { icon: LucideIcon; label: string; note: string; bg: string; pos: string }[] = [
  { icon: FileSignature, label: "Proposal", note: "Estimate sent, agreement signed in the browser.", bg: "#E2F298", pos: "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2" },
  { icon: Video, label: "Call", note: "Recorded on your machine — no bot joins.", bg: "#D0E5F2", pos: "right-0 top-[22%] translate-x-1/3" },
  { icon: MessageSquare, label: "Feedback", note: "Comments land on the deliverable, not in chat.", bg: "#F6D0C7", pos: "bottom-[14%] right-0 translate-x-1/3" },
  { icon: Receipt, label: "Invoice", note: "Built from tracked hours, sent in two clicks.", bg: "#E8E8E3", pos: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" },
  { icon: Banknote, label: "Paid", note: "Money lands, the loop closes, the next one opens.", bg: "#C4F041", pos: "bottom-[14%] left-0 -translate-x-1/3" },
  { icon: Timer, label: "Hours", note: "Timer tied to the project, never re-typed.", bg: "#FFFFFF", pos: "left-0 top-[22%] -translate-x-1/3" },
];

export default function LoopsiiIntro({
  eyebrow = "What is Loopsii",
  heading = "Less to organise. More time to do the work.",
  body = "Loopsii helps freelance designers and developers manage their entire workflow in one app. Every project follows a familiar loop — Loopsii keeps it moving, so you don't have to think about what comes next.",
  steps = ["Proposal", "Call", "Feedback", "Invoice", "Paid", "Hours"],
}: LoopsiiIntroProps) {
  const [active, setActive] = useState(0);
  const node = NODES[active];

  return (
    <section style={{ fontFamily: FONT }} className="overflow-hidden rounded-[28px] bg-[#FFFFFF] px-6 py-14 text-[#1C1C1A] sm:px-10 sm:py-20">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <p style={{ fontFamily: MONO }} className="inline-flex items-center gap-2 rounded-full bg-[#E2F298] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#0F6E57]">
            {eyebrow}
          </p>
          <h2 className="mt-6 text-[clamp(34px,5vw,56px)] font-semibold leading-[1.04] tracking-[-0.03em]">{heading}</h2>
          <p className="mt-5 max-w-[480px] text-[17px] leading-relaxed text-[#73736E]">{body}</p>

          <ol className="mt-9 flex flex-wrap items-center gap-2">
            {steps.map((step, i) => (
              <li key={step} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  className={`rounded-full px-4 py-2 text-[14px] font-semibold transition ${active === i ? "bg-[#1C1C1A] text-[#C4F041]" : "bg-[#F6F6F4] text-[#73736E] hover:bg-[#E8E8E3] hover:text-[#1C1C1A]"}`}
                >
                  {step}
                </button>
                {i < steps.length - 1 && <ArrowRight className="h-4 w-4 text-[#9E9E96]" />}
              </li>
            ))}
          </ol>

          <div className="mt-7 max-w-[440px] rounded-[18px] border border-[#E8E8E3] bg-[#F6F6F4] p-5">
            <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.16em] text-[#73736E]">
              Step {active + 1} / {NODES.length} — {node.label}
            </p>
            <p className="mt-2 text-[16px] leading-relaxed">{node.note}</p>
          </div>
        </div>

        {/* loop diagram */}
        <div className="relative mx-auto aspect-square w-full max-w-[460px]">
          <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
            <circle cx="200" cy="200" r="158" fill="none" stroke="#E8E8E3" strokeWidth="2" strokeDasharray="3 7" />
            <circle cx="200" cy="200" r="158" fill="none" stroke="#C4F041" strokeWidth="5" strokeLinecap="round" strokeDasharray="300 693" transform="rotate(-90 200 200)" />
            <circle cx="200" cy="200" r="104" fill="#F6F6F4" />
          </svg>
          <div className="absolute left-1/2 top-1/2 w-[46%] -translate-x-1/2 -translate-y-1/2 text-center">
            <p style={{ fontFamily: HAND }} className="text-[28px] leading-none text-[#0F6E57]">the loop</p>
            <p className="mt-2 text-[15px] font-semibold leading-snug">One project,<br />start to paid.</p>
            <p style={{ fontFamily: MONO }} className="mt-2 text-[10px] uppercase tracking-[0.16em] text-[#9E9E96]">tap a step</p>
          </div>
          {NODES.map(({ icon: Icon, label, bg, pos }, i) => (
            <button
              key={label}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={`absolute ${pos} flex items-center gap-2 rounded-full border px-3.5 py-2.5 text-[13px] font-semibold shadow-[0_12px_30px_rgba(28,28,26,0.12)] transition ${active === i ? "scale-110 border-[#1C1C1A]" : "border-[#1C1C1A]/10 hover:scale-105"}`}
              style={{ background: bg }}
            >
              <Icon className="h-4 w-4" strokeWidth={2.3} />
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
