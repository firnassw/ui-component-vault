// Loader — rebuild bersih (clean room) dari section The Content Architecture; teks placeholder, tanpa aset asli.
// Perkiraan: spiral teks mono diganti cincin SVG textPath berputar lambat, bukan aset situs asli.

import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";

export type ContentArchLoaderProps = { label?: string; spiralText?: string; replayLabel?: string };

const RINGS = [54, 86, 118, 150, 182, 214];

export default function ContentArchLoader({ label = "LOADING CONTENT", spiralText = "CONTENT · STRUCTURE · SYSTEM · ", replayLabel = "REPLAY" }: ContentArchLoaderProps) {
  const [percent, setPercent] = useState(0);
  const [run, setRun] = useState(0);
  useEffect(() => {
    setPercent(0);
    const id = setInterval(() => setPercent((p) => (p >= 100 ? 100 : p + 2)), 40);
    return () => clearInterval(id);
  }, [run]);
  return (
    <section className="font-tca relative grid min-h-[640px] grid-cols-2 overflow-hidden bg-[#F1EEE4] text-[#1B1B1B]">
      <style>{`@keyframes tca-spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
      <div className="flex flex-col justify-between p-6 md:p-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#8A8578]">{label}</p>
        <div>
          <p className="text-5xl font-semibold leading-none tracking-tight md:text-7xl">{percent}%</p>
          <button onClick={() => setRun((r) => r + 1)} className="mt-6 inline-flex items-center gap-2 rounded-sm border border-dotted border-[#1B1B1B] px-4 py-2 font-mono text-[11px] uppercase tracking-widest hover:bg-[#1B1B1B] hover:text-[#F1EEE4]">
            <RotateCcw className="h-3.5 w-3.5" /> {replayLabel}
          </button>
        </div>
      </div>
      <div className="relative grid place-items-center overflow-hidden bg-[#1B1B1B]">
        <svg viewBox="0 0 480 480" className="h-[420px] w-[420px] max-w-none md:h-[560px] md:w-[560px]" style={{ animation: "tca-spin 60s linear infinite" }} aria-hidden="true">
          <defs>
            {RINGS.map((r) => (
              <path key={r} id={`tca-loader-ring-${r}`} d={`M ${240 - r},240 a ${r},${r} 0 1,1 ${r * 2},0 a ${r},${r} 0 1,1 ${-r * 2},0`} fill="none" />
            ))}
          </defs>
          {RINGS.map((r, i) => (
            <text key={r} fill={i % 2 ? "#8A8578" : "#F1EEE4"} fontSize="13" fontFamily="monospace" letterSpacing="3">
              <textPath href={`#tca-loader-ring-${r}`}>{spiralText.repeat(4)}</textPath>
            </text>
          ))}
          <circle cx="240" cy="240" r="5" fill="#FF7A00" />
        </svg>
      </div>
      <div className="absolute left-1/2 top-6 flex -translate-x-1/2 items-center gap-3 rounded-full border border-dotted border-[#8A8578] bg-[#FFFFFF] px-5 py-2 font-mono text-[11px] uppercase tracking-widest">
        <span className="h-2 w-2 rounded-full bg-[#FF7A00]" /> {label} · {percent}%
      </div>
    </section>
  );
}
