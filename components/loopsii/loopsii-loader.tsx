// Loopsii Loader — clean-room rebuild of the Loopsii intro counter; CSS only, no original assets.

import { useEffect, useState } from "react";
import { ArrowRight, RefreshCcw } from "lucide-react";

export type LoopsiiLoaderProps = {
  brand?: string;
  tagline?: string;
  words?: string[];
  durationMs?: number;
};

const FONT = "Saans, Inter, Helvetica, Arial, sans-serif";
const MONO = "'Geist Mono', ui-monospace, SFMono-Regular, monospace";
const HAND = "Caveat, cursive";

export default function LoopsiiLoader({
  brand = "Loopsii",
  tagline = "the all-in-one app for freelancers",
  words = ["invoices", "time tracking", "client calls", "proposals", "contracts", "follow-ups"],
  durationMs = 2600,
}: LoopsiiLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    setProgress(0);
    const started = Date.now();
    const id = window.setInterval(() => {
      const t = Math.min(1, (Date.now() - started) / durationMs);
      setProgress(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t >= 1) window.clearInterval(id);
    }, 30);
    return () => window.clearInterval(id);
  }, [durationMs, run]);

  const word = words[Math.min(words.length - 1, Math.floor((progress / 100) * words.length))];
  const done = progress >= 100;

  return (
    <section style={{ fontFamily: FONT }} className="relative flex min-h-[560px] flex-col overflow-hidden rounded-[28px] bg-[#1C1C1A] px-6 py-8 text-[#F6F6F4] sm:px-10 sm:py-10">
      {/* faint loop rings */}
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full border border-[#F6F6F4]/10" />
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-[320px] w-[320px] rounded-full border border-[#C4F041]/25" />
      <div aria-hidden className="pointer-events-none absolute -bottom-52 -left-32 h-[420px] w-[420px] rounded-full border border-[#F6F6F4]/10" />

      <header className="relative flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-[11px] bg-[#C4F041] text-[#1C1C1A]">
            <RefreshCcw className="h-5 w-5" strokeWidth={2.6} />
          </span>
          <span className="text-[19px] font-semibold tracking-[-0.02em]">{brand}</span>
        </div>
        <p style={{ fontFamily: MONO }} className="hidden text-[11px] uppercase tracking-[0.18em] text-[#9E9E96] sm:block">
          {tagline}
        </p>
      </header>

      <div className="relative flex flex-1 flex-col justify-end pb-4 pt-16">
        <p style={{ fontFamily: HAND }} className="mb-3 -rotate-2 text-[26px] leading-none text-[#C4F041]">
          {done ? "loop closed — let's go" : `loading your ${word}…`}
        </p>
        <div className="flex flex-wrap items-end gap-x-5 gap-y-2">
          <p style={{ fontFamily: MONO }} className="text-[clamp(88px,18vw,190px)] font-medium leading-[0.85] tracking-[-0.05em] tabular-nums">
            {String(progress).padStart(3, "0")}
            <span className="text-[#C4F041]">%</span>
          </p>
          <p className="max-w-[240px] pb-4 text-[15px] leading-snug text-[#9E9E96]">
            One account, all your clients, one simple workflow.
          </p>
        </div>

        <div className="mt-8 h-2 overflow-hidden rounded-full bg-[#F6F6F4]/12" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded-full bg-[#C4F041] transition-[width] duration-100 ease-linear" style={{ width: `${progress}%` }} />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <ul style={{ fontFamily: MONO }} className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] uppercase tracking-[0.14em]">
            {words.map((w) => (
              <li key={w} className={w === word && !done ? "text-[#C4F041]" : "text-[#73736E]"}>{w}</li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setRun((r) => r + 1)}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold transition ${done ? "bg-[#C4F041] text-[#1C1C1A] hover:bg-[#E2F298]" : "bg-[#F6F6F4]/10 text-[#9E9E96]"}`}
          >
            {done ? "Start your loop here" : "Hold on…"}
            <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
          </button>
        </div>
      </div>
    </section>
  );
}
