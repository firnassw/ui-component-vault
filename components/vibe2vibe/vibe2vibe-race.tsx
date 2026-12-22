// Race — rebuild bersih (clean room) dari CRT race minigame Vibe2Vibe; teks placeholder, tanpa aset asli.

import { useState } from "react";
import { Flag, Gauge, Trophy } from "lucide-react";

export type Vibe2VibeRaceProps = {
  roomLabel?: string;
  title?: string;
  leaderboard?: { name: string; score: number }[];
  initialSpeed?: number;
};

const FONT = "Inter, Helvetica, Arial, sans-serif";
const PIXEL = "'Silkscreen', 'Courier New', monospace";

export default function Vibe2VibeRace({
  roomLabel = "TV",
  title = "CRT Race",
  leaderboard = [
    { name: "VIBE", score: 9820 },
    { name: "DVR", score: 8740 },
    { name: "YOU", score: 0 },
  ],
  initialSpeed = 86,
}: Vibe2VibeRaceProps) {
  const [speed, setSpeed] = useState(initialSpeed);
  const [score, setScore] = useState(1240);
  const [lane, setLane] = useState(0); // -1 kiri, 0 tengah, 1 kanan

  const gas = () => { setSpeed((s) => Math.min(212, s + 18)); setScore((s) => s + 120); };
  const brake = () => { setSpeed((s) => Math.max(0, s - 24)); setScore((s) => s + 20); };

  return (
    <section style={{ fontFamily: FONT }} className="overflow-hidden rounded-[22px] border border-white/10 bg-[#121418] px-5 py-7 text-[#EDF0F2] sm:px-8 sm:py-9">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p style={{ fontFamily: PIXEL }} className="text-[11px] uppercase tracking-[0.16em] text-[#FF5F57]">{roomLabel} · Minigame</p>
          <h3 style={{ fontFamily: PIXEL }} className="mt-1 text-[clamp(26px,5vw,40px)] leading-none">{title}</h3>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#1E2125] px-3.5 py-1.5 text-[12px] font-bold text-[#AEB6C2]">
          <Flag className="h-4 w-4 text-[#C6F432]" /> Lap 2 / 3
        </span>
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_240px]">
        {/* CRT */}
        <div className="rounded-[28px] bg-gradient-to-b from-[#AEB6C2] to-[#6E7681] p-3 shadow-[0_28px_60px_rgba(0,0,0,0.5)] sm:p-4">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-[#111318]">
            <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(180deg,#1B2A52 0%,#2F6FE0 42%,#111318 42.2%,#1E2125 100%)" }} />
            <div aria-hidden className="absolute left-[8%] top-[10%] h-10 w-10 rounded-full bg-[#FFB040]" />
            {/* jalan perspektif */}
            <svg aria-hidden viewBox="0 0 400 300" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
              <polygon points="168,126 232,126 400,300 0,300" fill="#26292F" />
              <polygon points="168,126 178,126 60,300 0,300" fill="#D7262E" />
              <polygon points="222,126 232,126 400,300 340,300" fill="#DFE5EC" />
              <polygon points="197,140 203,140 210,175 190,175" fill="#DFE5EC" />
              <polygon points="194,195 206,195 218,245 182,245" fill="#DFE5EC" />
              <polygon points="190,262 210,262 224,300 176,300" fill="#C6F432" />
            </svg>
            {/* mobil pixel */}
            <div aria-hidden className="absolute bottom-[7%] left-1/2 transition-transform duration-300" style={{ transform: `translateX(calc(-50% + ${lane * 72}px))` }}>
              <div className="mx-auto h-5 w-14 rounded-t-[6px] bg-[#2F6FE0]" />
              <div className="flex h-8 w-24 items-center justify-center rounded-[6px] bg-[#D7262E] shadow-xl">
                <span style={{ fontFamily: PIXEL }} className="text-[11px] text-white">VIBE</span>
              </div>
              <div className="flex justify-between px-1"><span className="h-5 w-5 rounded-[4px] bg-[#111318]" /><span className="h-5 w-5 rounded-[4px] bg-[#111318]" /></div>
            </div>
            {/* HUD */}
            <div className="absolute left-4 top-4 rounded-[10px] bg-[#111318]/75 px-3 py-2 backdrop-blur">
              <p style={{ fontFamily: PIXEL }} className="text-[10px] uppercase text-[#AEB6C2]">Score</p>
              <p style={{ fontFamily: PIXEL }} className="text-[20px] leading-none text-[#C6F432]">{score.toLocaleString("en-US")}</p>
            </div>
            <div className="absolute right-4 top-4 rounded-[10px] bg-[#111318]/75 px-3 py-2 text-right backdrop-blur">
              <p style={{ fontFamily: PIXEL }} className="text-[10px] uppercase text-[#AEB6C2]">Speed</p>
              <p style={{ fontFamily: PIXEL }} className="text-[20px] leading-none text-[#FFB040]">{speed} <span className="text-[11px]">km/h</span></p>
            </div>
            <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 4px)" }} />
          </div>
          <div className="flex items-center justify-between px-2 pb-1 pt-3 text-[#121418]">
            <span style={{ fontFamily: PIXEL }} className="text-[11px] uppercase tracking-[0.14em]">Vibe CRT-90</span>
            <span className="flex gap-1.5">{["#FF5F57", "#FFB040", "#C6F432"].map((c) => <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />)}</span>
          </div>
        </div>

        {/* leaderboard + kontrol */}
        <div className="flex flex-col gap-4">
          <div className="rounded-[18px] border border-white/10 bg-[#1E2125] p-5">
            <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] text-[#AEB6C2]"><Trophy className="h-4 w-4 text-[#FFB040]" /> Leaderboard</p>
            <ol className="mt-4 space-y-2.5">
              {leaderboard.map((row, i) => (
                <li key={row.name} className={`flex items-center justify-between rounded-[10px] px-3 py-2 text-[13px] font-semibold ${row.name === "YOU" ? "bg-[#C6F432] text-[#121418]" : "bg-[#111318] text-[#EDF0F2]"}`}>
                  <span style={{ fontFamily: PIXEL }}>{i + 1}. {row.name}</span>
                  <span style={{ fontFamily: PIXEL }}>{(row.name === "YOU" ? score : row.score).toLocaleString("en-US")}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={brake} className="rounded-[14px] border border-[#FF5F57]/50 bg-[#FF5F57]/12 px-4 py-3.5 text-[13px] font-bold uppercase tracking-[0.1em] text-[#FF5F57] transition active:scale-95">Brake</button>
            <button type="button" onClick={gas} className="inline-flex items-center justify-center gap-2 rounded-[14px] bg-[#C6F432] px-4 py-3.5 text-[13px] font-bold uppercase tracking-[0.1em] text-[#121418] transition active:scale-95"><Gauge className="h-4 w-4" /> Gas</button>
            <button type="button" onClick={() => setLane((l) => Math.max(-1, l - 1))} className="rounded-[14px] border border-white/12 bg-[#1E2125] px-4 py-3 text-[13px] font-bold transition active:scale-95">← Left</button>
            <button type="button" onClick={() => setLane((l) => Math.min(1, l + 1))} className="rounded-[14px] border border-white/12 bg-[#1E2125] px-4 py-3 text-[13px] font-bold transition active:scale-95">Right →</button>
          </div>
        </div>
      </div>
    </section>
  );
}
