// Desk — rebuild bersih (clean room) dari sampler "Scrivania" Vibe2Vibe; teks placeholder, tanpa aset asli.

import { useState } from "react";
import { Music2, Pause, Play, SkipForward } from "lucide-react";

export type Vibe2VibeDeskProps = {
  roomLabel?: string;
  trackTitle?: string;
  trackNote?: string;
  padLabels?: string[];
};

const FONT = "Inter, Helvetica, Arial, sans-serif";
const PIXEL = "'Silkscreen', 'Courier New', monospace";
const PAD_COLORS = ["#C6F432", "#FF5F57", "#2F6FE0", "#FFB040"];
const WAVE = [22, 38, 55, 34, 70, 48, 88, 60, 42, 96, 66, 38, 78, 52, 30, 84, 58, 44, 92, 64, 36, 74, 50, 28, 68, 46, 82, 56, 40, 62, 34, 48];

export default function Vibe2VibeDesk({
  roomLabel = "Scrivania",
  trackTitle = "Vibe2Vibe#001",
  trackNote = "Fuori ora su Spotify",
  padLabels = ["Kick", "Snare", "Hat", "Clap", "Bass", "Chord", "Vox", "Loop", "Shaker", "Tom", "Keys", "FX", "808", "Arp", "Pad", "Drop"],
}: Vibe2VibeDeskProps) {
  const [lit, setLit] = useState<number[]>([0, 5, 10, 15]);
  const [playing, setPlaying] = useState(true);
  const [lastPad, setLastPad] = useState("Drop");

  const togglePad = (i: number, label: string) => {
    setLastPad(label);
    setLit((prev) => (prev.includes(i) ? prev.filter((p) => p !== i) : [...prev, i]));
  };

  return (
    <section style={{ fontFamily: FONT }} className="overflow-hidden rounded-[22px] border border-white/10 bg-[#121418] text-[#EDF0F2]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#1E2125] px-5 py-4 sm:px-7">
        <div>
          <p style={{ fontFamily: PIXEL }} className="text-[11px] uppercase tracking-[0.16em] text-[#C6F432]">{roomLabel} · Sampler</p>
          <h3 className="mt-1 text-xl font-bold sm:text-2xl">{trackTitle}</h3>
          <p className="mt-0.5 text-[13px] text-[#AEB6C2]">{trackNote}</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#C6F432]/40 bg-[#C6F432]/10 px-3.5 py-1.5 text-[12px] font-bold text-[#C6F432]">
          <Music2 className="h-4 w-4" /> {lastPad}
        </span>
      </div>

      <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1fr_300px]">
        <div className="grid grid-cols-4 gap-2.5 sm:gap-3" role="group" aria-label="Sampler pads">
          {padLabels.slice(0, 16).map((label, i) => {
            const color = PAD_COLORS[i % PAD_COLORS.length];
            const isLit = lit.includes(i);
            return (
              <button key={label} type="button" onClick={() => togglePad(i, label)} aria-pressed={isLit} className="aspect-square rounded-[14px] border p-2 text-left transition active:scale-95 sm:rounded-[18px] sm:p-3" style={{ background: isLit ? color : "#1E2125", borderColor: isLit ? color : "rgba(255,255,255,0.1)", boxShadow: isLit ? `0 10px 28px ${color}55` : "none", color: isLit ? "#121418" : "#AEB6C2" }}>
                <span style={{ fontFamily: PIXEL }} className="block text-[10px] opacity-70">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-1 block text-[12px] font-bold sm:text-[13px]">{label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col justify-between gap-6 rounded-[18px] border border-white/10 bg-[#111318] p-5">
          <div>
            <p style={{ fontFamily: PIXEL }} className="text-[11px] uppercase tracking-[0.16em] text-[#AEB6C2]">Waveform</p>
            <div className="mt-4 flex h-24 items-center gap-[3px]" aria-hidden>
              {WAVE.map((h, i) => (
                <span key={i} className="flex-1 rounded-full transition-all" style={{ height: `${playing ? h : Math.max(14, h * 0.35)}%`, background: i % 8 === 0 ? "#FF5F57" : i % 4 === 0 ? "#FFB040" : "#C6F432", opacity: playing ? 1 : 0.45 }} />
              ))}
            </div>
            <div className="mt-4 flex justify-between text-[11px] font-semibold text-[#AEB6C2]"><span>0:42</span><span>2:18</span></div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#1E2125]"><div className="h-full w-[32%] rounded-full bg-[#C6F432]" /></div>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setPlaying((p) => !p)} aria-pressed={playing} className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#C6F432] text-[#121418] transition hover:scale-105">
              {playing ? <Pause className="h-6 w-6" /> : <Play className="ml-0.5 h-6 w-6" />}
            </button>
            <button type="button" onClick={() => setLit([1, 6, 11, 12])} aria-label="Next pattern" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#1E2125] transition hover:border-[#C6F432] hover:text-[#C6F432]">
              <SkipForward className="h-5 w-5" />
            </button>
            <p className="text-[13px] leading-snug text-[#AEB6C2]">{playing ? "Playing in the room" : "Paused — tap a pad"}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
