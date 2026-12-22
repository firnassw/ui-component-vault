// Preloader — clean-room rebuild of the Autopilot launch preloader; placeholder text, no original assets.
import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";

export interface AutopilotPreloaderProps {
  wordmark?: string;
  tagline?: string;
  durationMs?: number;
}

const FONT = "'FK Grotesk', Inter, Helvetica, Arial, sans-serif";

export default function AutopilotPreloader({
  wordmark = "Autopilot",
  tagline = "Instant access to the world's capital.",
  durationMs = 2400,
}: AutopilotPreloaderProps) {
  const [count, setCount] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    setCount(0);
    const step = Math.max(16, Math.floor(durationMs / 100));
    const id = window.setInterval(() => {
      setCount((c) => {
        if (c >= 100) {
          window.clearInterval(id);
          return 100;
        }
        return c + 1;
      });
    }, step);
    return () => window.clearInterval(id);
  }, [durationMs, run]);

  return (
    <section
      style={{ fontFamily: FONT }}
      className="relative flex min-h-[560px] flex-col justify-between overflow-hidden bg-[#0D0D0D] px-4 py-10 text-[#F1F2F3] md:min-h-[720px] md:px-10 md:py-14"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(60% 50% at 50% 38%, rgba(60,190,105,0.10) 0%, transparent 70%)" }} />
      <div className="relative flex items-center gap-3">
        <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full border border-[#222222] bg-[#141414]">
          <span className="h-4 w-4 rounded-full border-2 border-[#F1F2F3] border-t-transparent" style={{ transform: `rotate(${count * 3.6}deg)` }} />
        </span>
        <span className="text-[22px] font-medium tracking-tight">{wordmark}</span>
        <span className="ml-auto hidden text-[11px] uppercase tracking-[0.18em] text-[#DCDDE0] sm:block">Loading capital</span>
      </div>

      <div className="relative">
        <p className="max-w-[560px] text-[28px] font-medium leading-[1.05] tracking-tight md:text-[44px]">{tagline}</p>
        <div className="mt-10 flex items-end justify-between gap-6">
          <p className="text-[88px] font-medium leading-[0.85] tracking-tight tabular-nums md:text-[180px]">
            {count}
            <span className="text-[#3CBE69]">%</span>
          </p>
          <button
            type="button"
            onClick={() => setRun((r) => r + 1)}
            className="mb-2 inline-flex shrink-0 items-center gap-2 rounded-full border border-[#222222] bg-[#141414] px-5 py-2.5 text-[13px] font-medium transition hover:border-[#F1F2F3]"
          >
            <RotateCcw className="h-4 w-4" /> Replay
          </button>
        </div>
        <div className="mt-8 h-[2px] w-full overflow-hidden rounded-full bg-[#222222]" role="progressbar" aria-valuenow={count} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded-full bg-[#3CBE69] transition-[width] duration-100" style={{ width: `${count}%` }} />
        </div>
        <div className="mt-4 flex justify-between text-[11px] uppercase tracking-[0.18em] text-[#DCDDE0]">
          <span>{count >= 100 ? "Ready" : "Preparing your fund"}</span>
          <span>NVDA · AAPL · GOOG</span>
        </div>
      </div>
    </section>
  );
}
