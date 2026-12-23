// Loopsii Pain — clean-room rebuild of "Too many things pulling you away" sticky-note scatter.

import { useState } from "react";
import { Pin, RotateCcw } from "lucide-react";

export type LoopsiiPainProps = {
  heading?: string;
  subheading?: string;
  notes?: string[];
};

const FONT = "Saans, Inter, Helvetica, Arial, sans-serif";
const MONO = "'Geist Mono', ui-monospace, SFMono-Regular, monospace";
const HAND = "Caveat, cursive";

const STYLES = [
  { bg: "#F6D0C7", rotate: -5 }, { bg: "#D0E5F2", rotate: 3 }, { bg: "#E2F298", rotate: -2 },
  { bg: "#FFFFFF", rotate: 5 }, { bg: "#E8E8E3", rotate: -4 }, { bg: "#D0E5F2", rotate: 2 },
  { bg: "#E2F298", rotate: 4 }, { bg: "#F6D0C7", rotate: -3 }, { bg: "#FFFFFF", rotate: -5 },
  { bg: "#E8E8E3", rotate: 3 }, { bg: "#F6D0C7", rotate: 2 },
];

export default function LoopsiiPain({
  heading = "Too many things pulling you away",
  subheading = "from the work that actually matters",
  notes = [
    "Forgot to start the timer", "Where's that file?", "How long was that call?",
    "Did I send that invoice?", "What changed last round?", "Following up. Again.",
    "Is this profitable?", "\"Just one more change\"", "Where's that client task?",
    "Chasing feedback", "Did I log those hours?",
  ],
}: LoopsiiPainProps) {
  const [cleared, setCleared] = useState<number[]>([]);
  const remaining = notes.length - cleared.length;

  const toggle = (i: number) =>
    setCleared((c) => (c.includes(i) ? c.filter((x) => x !== i) : [...c, i]));

  return (
    <section style={{ fontFamily: FONT }} className="overflow-hidden rounded-[28px] bg-[#E8E8E3] px-6 py-14 text-[#1C1C1A] sm:px-10 sm:py-20">
      <div className="mx-auto max-w-[760px] text-center">
        <p style={{ fontFamily: MONO }} className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#73736E]">
          The freelance tax nobody invoices for
        </p>
        <h2 className="mt-5 text-[clamp(34px,5.5vw,60px)] font-semibold leading-[1.04] tracking-[-0.03em]">
          {heading}{" "}
          <span className="text-[#73736E]">{subheading}</span>
        </h2>
        <p style={{ fontFamily: HAND }} className="mt-4 -rotate-1 text-[26px] text-[#0F6E57]">
          tap a note to clear it — imagine them all gone
        </p>
      </div>

      <div className="relative mx-auto mt-12 max-w-[980px]">
        {/* centre mark */}
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#1C1C1A] text-[30px] font-light tracking-[0.2em] text-[#C4F041] shadow-[0_20px_50px_rgba(28,28,26,0.30)] md:flex">
          ( )
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {notes.map((note, i) => {
            const style = STYLES[i % STYLES.length];
            const gone = cleared.includes(i);
            return (
              <li key={note} className={i === 5 ? "lg:col-start-3" : ""}>
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-pressed={gone}
                  className={`relative flex min-h-[118px] w-full flex-col justify-between rounded-[6px] p-4 text-left shadow-[0_14px_30px_rgba(28,28,26,0.14)] transition duration-300 hover:-translate-y-1 ${gone ? "opacity-35 saturate-0" : ""}`}
                  style={{ background: style.bg, transform: `rotate(${style.rotate}deg)` }}
                >
                  <Pin className="h-4 w-4 text-[#73736E]" strokeWidth={2.2} />
                  <span style={{ fontFamily: HAND }} className={`text-[24px] font-semibold leading-[1.05] ${gone ? "line-through decoration-[#0F6E57] decoration-2" : ""}`}>
                    {note}
                  </span>
                  <span style={{ fontFamily: MONO }} className="text-[10px] uppercase tracking-[0.14em] text-[#73736E]">
                    {gone ? "handled ✓" : "still on you"}
                  </span>
                </button>
              </li>
            );
          })}

          <li>
            <div className="flex min-h-[118px] flex-col justify-between rounded-[6px] bg-[#1C1C1A] p-4 text-[#F6F6F4] shadow-[0_14px_30px_rgba(28,28,26,0.25)]" style={{ transform: "rotate(2deg)" }}>
              <p style={{ fontFamily: MONO }} className="text-[10px] uppercase tracking-[0.14em] text-[#9E9E96]">Open loops</p>
              <p className="text-[40px] font-semibold leading-none">
                {remaining}
                <span className="text-[16px] font-medium text-[#9E9E96]"> / {notes.length}</span>
              </p>
              <button
                type="button"
                onClick={() => setCleared([])}
                className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#C4F041] px-3 py-1.5 text-[12px] font-semibold text-[#1C1C1A] transition hover:bg-[#E2F298]"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.6} /> Reset the mess
              </button>
            </div>
          </li>
        </ul>
      </div>

      <p className="mx-auto mt-12 max-w-[520px] text-center text-[16px] leading-relaxed text-[#73736E]">
        None of these is the job you were hired for. Together they eat the week — quietly, one open loop at a time.
      </p>
    </section>
  );
}
