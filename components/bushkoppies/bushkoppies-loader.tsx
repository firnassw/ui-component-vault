// Loader — rebuild bersih (clean room) dari layar pembuka Bushkoppies; teks placeholder, tanpa aset asli.
// Mirip aslinya: latar ink, counter condensed raksasa cream, progress bar flare, label pemanasan.

import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";

export type BushkoppiesLoaderProps = {
  tagline?: string;
  statusLabel?: string;
  replayLabel?: string;
  durationMs?: number;
};

const FONT = "'Nudge Wide', Helvetica, Arial, sans-serif";
const DISPLAY = "'Nudge', 'Arial Narrow', Impact, sans-serif";

export default function BushkoppiesLoader({
  tagline = "Sports is culture",
  statusLabel = "Warming up",
  replayLabel = "Replay",
  durationMs = 2200,
}: BushkoppiesLoaderProps) {
  const [count, setCount] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    setCount(0);
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / durationMs);
      setCount(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [durationMs, run]);

  return (
    <section
      style={{ fontFamily: FONT }}
      className="relative flex min-h-[520px] flex-col justify-between overflow-hidden bg-[#161615] px-[clamp(16px,2.4vw,40px)] py-[clamp(16px,2.4vw,40px)] text-[#FFFEE2]"
    >
      <div className="flex items-start justify-between gap-4">
        <p
          style={{ fontFamily: DISPLAY }}
          className="text-[22px] font-bold uppercase leading-none tracking-[0.02em] sm:text-[28px]"
        >
          Bushkoppies<span className="text-[#F96D3D]">.</span>
        </p>
        <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#F96D3D]" />
          On air soon
        </span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p
            style={{ fontFamily: DISPLAY }}
            className="text-[clamp(120px,26vw,300px)] font-bold uppercase leading-[0.82] tracking-tight tabular-nums"
            aria-live="polite"
          >
            {String(count).padStart(3, "0")}
          </p>
          <p className="mt-3 max-w-[340px] text-[15px] leading-snug text-[#FFFEE2]/70 sm:text-[17px]">
            {tagline}
            <span className="text-[#E4B21F]"> — </span>
            {count >= 100 ? "we are live." : "the broadcast is about to begin."}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="inline-flex items-center gap-2 rounded-full border border-[#FFFEE2]/40 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] transition hover:border-[#F96D3D] hover:text-[#F96D3D]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {replayLabel}
        </button>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A8A7E]">
          <span>{statusLabel}</span>
          <span className="tabular-nums text-[#FFFEE2]">{count}%</span>
        </div>
        <div className="h-[6px] w-full overflow-hidden bg-[#FFFEE2]/15">
          <div
            className="h-full bg-[#F96D3D] transition-[width] duration-100 ease-linear"
            style={{ width: `${count}%` }}
          />
        </div>
      </div>
    </section>
  );
}
