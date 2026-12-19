// Navbar — rebuild bersih (clean room) dari section booleanSequence; teks placeholder, tanpa aset asli.
// Perkiraan: kontrol mode tanda dibuat sebagai tombol tersegmentasi, bukan panel situs asli.

import { useState } from "react";
import { Pause, Play } from "lucide-react";

export type BooleanSequenceNavbarProps = { wordLight?: string; wordBold?: string; tag?: string };

const MODES = ["+ −", "0 1", "> <"] as const;

export default function BooleanSequenceNavbar({ wordLight = "boolean", wordBold = "Sequence", tag = "GENERATIVE SIGNS" }: BooleanSequenceNavbarProps) {
  const [mode, setMode] = useState<(typeof MODES)[number]>("+ −");
  const [paused, setPaused] = useState(false);

  return (
    <header className="font-boolean sticky top-0 z-10 border-b border-[#FFFFFF]/15 bg-[#0A0A0A] px-6 text-[#FFFFFF] md:px-10">
      <div className="mx-auto flex h-16 max-w-7xl flex-wrap items-center justify-between gap-4 py-3 md:h-20 md:py-0">
        <a href="#" className="flex items-baseline gap-3">
          <span className="text-xl tracking-tight md:text-2xl"><span className="font-light">{wordLight}</span><span className="font-bold">{wordBold}</span></span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.25em] text-[#9A9A9A] lg:inline">{tag}</span>
        </a>
        <div className="flex items-center gap-3">
          <div className="flex border border-[#FFFFFF]/25">
            {MODES.map((m) => (
              <button key={m} type="button" onClick={() => setMode(m)} aria-pressed={mode === m} className={`px-3 py-2 font-mono text-xs tracking-widest md:px-4 ${mode === m ? "bg-[#FF2A1A] text-[#0A0A0A]" : "text-[#FFFFFF] hover:text-[#FF2A1A]"}`}>{m}</button>
            ))}
          </div>
          <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play" : "Pause"} className="grid h-9 w-9 place-items-center border border-[#FFFFFF]/25 hover:border-[#FF2A1A] hover:text-[#FF2A1A]">
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
