// Loader — rebuild bersih (clean room) dari section booleanSequence; teks placeholder, tanpa aset asli.
// Perkiraan: field biner dibuat dari grid div deterministik, bukan canvas situs asli.

import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";

export type BooleanSequenceLoaderProps = { code?: string; label?: string; doneLabel?: string; replayLabel?: string };

const rand = (seed: number, i: number) => { const x = Math.sin(seed * 127.1 + i * 311.7) * 43758.5453; return x - Math.floor(x); };

export default function BooleanSequenceLoader({ code = "0100 0011 0110 1111 0110 0100 0110 0101", label = "LOADING SEQUENCE", doneLabel = "SEQUENCE READY", replayLabel = "REPLAY" }: BooleanSequenceLoaderProps) {
  const [percent, setPercent] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    setPercent(0);
    const id = window.setInterval(() => {
      setPercent((p) => {
        if (p >= 100) { window.clearInterval(id); return 100; }
        return Math.min(100, p + 1);
      });
    }, 24);
    return () => window.clearInterval(id);
  }, [run]);

  return (
    <section className="font-boolean relative overflow-hidden bg-[#0A0A0A] px-6 py-20 text-[#FFFFFF] md:px-10 md:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid grid-cols-[repeat(16,minmax(0,1fr))] content-between p-6 font-mono text-[10px] leading-none md:grid-cols-[repeat(24,minmax(0,1fr))] md:p-10">
        {Array.from({ length: 288 }, (_, i) => (
          <span key={i} className={rand(7, i) > 0.82 ? "text-[#FF2A1A]/40" : "text-[#FFFFFF]/10"}>{rand(3, i) > 0.5 ? "1" : "0"}</span>
        ))}
      </div>
      <div className="relative mx-auto flex min-h-[420px] max-w-6xl flex-col items-center justify-center text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#9A9A9A]">{code}</p>
        <p className="mt-8 text-[120px] font-bold leading-none tracking-tight md:text-[220px]">{percent}<span className="text-[#FF2A1A]">%</span></p>
        <div className="mt-10 h-px w-full max-w-md bg-[#FFFFFF]/15">
          <div className="h-px bg-[#FF2A1A] transition-all duration-100" style={{ width: `${percent}%` }} />
        </div>
        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.3em] text-[#9A9A9A]">{percent >= 100 ? doneLabel : label}</p>
        <button type="button" onClick={() => setRun((r) => r + 1)} className="mt-10 inline-flex items-center gap-2 border border-[#FFFFFF]/25 px-5 py-3 font-mono text-[11px] uppercase tracking-widest hover:border-[#FF2A1A] hover:text-[#FF2A1A]">
          <RotateCcw className="h-4 w-4" /> {replayLabel}
        </button>
      </div>
    </section>
  );
}
