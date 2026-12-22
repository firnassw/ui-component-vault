// Loader — rebuild bersih (clean room) dari layar loading Vibe2Vibe; teks placeholder, tanpa aset asli.

import { useEffect, useState } from "react";
import { Music2, RotateCcw } from "lucide-react";

export type Vibe2VibeLoaderProps = {
  title?: string;
  loadingLabel?: string;
  credit?: string;
  initialProgress?: number;
};

const FONT = "Inter, Helvetica, Arial, sans-serif";
const PIXEL = "'Silkscreen', 'Courier New', monospace";

export default function Vibe2VibeLoader({
  title = "Vibe2Vibe",
  loadingLabel = "Accendo lo studio…",
  credit = "Crafted w/ love by dverso studio",
  initialProgress = 68,
}: Vibe2VibeLoaderProps) {
  const [progress, setProgress] = useState(initialProgress);
  const [run, setRun] = useState(0);

  useEffect(() => {
    setProgress(8);
    const id = setInterval(() => {
      setProgress((p) => (p >= 100 ? 100 : Math.min(100, p + 7)));
    }, 180);
    return () => clearInterval(id);
  }, [run]);

  return (
    <section
      style={{ fontFamily: FONT }}
      className="relative flex min-h-[560px] flex-col items-center justify-center overflow-hidden bg-[#121418] px-6 py-16 text-[#EDF0F2] sm:min-h-[640px]"
    >
      <div aria-hidden className="absolute inset-0 opacity-60" style={{ background: "radial-gradient(600px 320px at 50% 38%, rgba(198,244,50,0.12), transparent 65%), radial-gradient(500px 300px at 80% 85%, rgba(47,111,224,0.16), transparent 60%)" }} />
      <div className="relative flex flex-col items-center text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-[18px] bg-[#C6F432] text-[#121418] shadow-[0_16px_40px_rgba(198,244,50,0.25)]">
          <Music2 className="h-8 w-8" strokeWidth={2.4} />
        </span>
        <h2 style={{ fontFamily: PIXEL }} className="mt-6 text-[clamp(34px,7vw,64px)] leading-none tracking-tight">
          {title}
        </h2>
        <p className="mt-4 text-[15px] text-[#AEB6C2] sm:text-base">{loadingLabel}</p>

        <div className="mt-10 w-[min(420px,82vw)]">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-[#AEB6C2]">
            <span style={{ fontFamily: PIXEL }}>Loading room</span>
            <span style={{ fontFamily: PIXEL }} className="text-[#C6F432]">{progress}%</span>
          </div>
          <div className="mt-3 h-3 overflow-hidden rounded-full border border-white/10 bg-[#1E2125]">
            <div className="h-full rounded-full bg-[#C6F432] transition-all duration-200" style={{ width: `${progress}%` }} />
          </div>
          <div className="mt-3 flex gap-1.5" aria-hidden>
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="h-1.5 flex-1 rounded-full" style={{ background: progress >= (i + 1) * (100 / 12) ? "#C6F432" : "#1E2125" }} />
            ))}
          </div>
        </div>

        <button type="button" onClick={() => setRun((r) => r + 1)} className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1E2125] px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.14em] transition hover:border-[#C6F432] hover:text-[#C6F432]">
          <RotateCcw className="h-4 w-4" /> Replay
        </button>
        <p className="mt-10 text-[12px] text-[#AEB6C2]">{credit}</p>
      </div>
    </section>
  );
}
