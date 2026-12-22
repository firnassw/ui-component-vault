// Basket — rebuild bersih (clean room) dari minigame "Canestro" Vibe2Vibe; teks placeholder, tanpa aset asli.

import { useState } from "react";
import { Volleyball, Flame, RotateCcw } from "lucide-react";

export type Vibe2VibeBasketProps = {
  roomLabel?: string;
  title?: string;
  hint?: string;
};

const FONT = "Inter, Helvetica, Arial, sans-serif";
const PIXEL = "'Silkscreen', 'Courier New', monospace";
const POSTERS = [
  "linear-gradient(145deg,#2F6FE0,#7EB6FF)", "linear-gradient(145deg,#FFB040,#FF7EB6)",
  "linear-gradient(145deg,#DFE5EC,#AEB6C2)", "linear-gradient(145deg,#C6F432,#2F6FE0)",
  "linear-gradient(145deg,#FF5F57,#D7262E)", "linear-gradient(145deg,#7C5CFF,#FF7EB6)",
];

export default function Vibe2VibeBasket({
  roomLabel = "Canestro",
  title = "Tira nella stanza",
  hint = "Ogni tiro entra o rimbalza sul muro di poster.",
}: Vibe2VibeBasketProps) {
  const [score, setScore] = useState(6);
  const [shots, setShots] = useState(4);
  const [streak, setStreak] = useState(2);
  const [flying, setFlying] = useState(false);
  const [lastMade, setLastMade] = useState<boolean | null>(null);

  const shoot = () => {
    if (flying) return;
    // pola deterministik: 3 masuk, 1 fuori, berulang — tanpa Math.random
    const made = shots % 4 !== 3;
    setFlying(true);
    setLastMade(null);
    window.setTimeout(() => {
      setFlying(false);
      setLastMade(made);
      setShots((s) => s + 1);
      if (made) {
        setScore((s) => s + 2);
        setStreak((s) => s + 1);
      } else {
        setStreak(0);
      }
    }, 650);
  };

  const reset = () => { setScore(0); setShots(0); setStreak(0); setLastMade(null); };

  return (
    <section style={{ fontFamily: FONT }} className="overflow-hidden rounded-[22px] border border-white/10 bg-[#121418] text-[#EDF0F2]">
      <div className="relative min-h-[500px] overflow-hidden sm:min-h-[560px]" style={{ background: "linear-gradient(180deg,#23272E 0%,#1E2125 68%,#3A332A 68.2%,#2B261F 100%)" }}>
        {/* dinding poster */}
        <div aria-hidden className="absolute inset-x-0 top-0 grid h-[68%] grid-cols-3 gap-2.5 p-4 opacity-80 sm:grid-cols-6 sm:gap-3 sm:p-6">
          {POSTERS.map((bg, i) => (
            <div key={i} className="rounded-[4px] border-2 border-white/60 shadow-md" style={{ background: bg, transform: `rotate(${[-3, 4, -2, 3, -5, 2][i]}deg)` }} />
          ))}
        </div>
        <p aria-hidden style={{ fontFamily: PIXEL }} className="absolute left-5 top-5 -rotate-6 text-[clamp(30px,6vw,54px)] font-bold leading-none text-[#D7262E] drop-shadow-[3px_3px_0_#111318] sm:left-8">VIBE</p>

        {/* ring */}
        <div aria-hidden className="absolute right-[12%] top-[16%] sm:right-[18%]">
          <div className="flex h-24 w-32 items-center justify-center rounded-[8px] border-4 border-[#DFE5EC] bg-white/15 backdrop-blur-[1px] sm:h-28 sm:w-40">
            <span className="h-10 w-14 rounded-[4px] border-[3px] border-[#FF5F57]" />
          </div>
          <div className="relative mx-auto -mt-1 h-4 w-20">
            <span className="absolute inset-x-0 top-0 h-[5px] rounded-full bg-[#FF5F57]" />
            <svg viewBox="0 0 80 44" className="absolute left-1/2 top-[5px] w-16 -translate-x-1/2" fill="none" stroke="#DFE5EC" strokeWidth="2">
              <path d="M4 0 L18 42 M76 0 L62 42 M4 0 L62 42 M76 0 L18 42 M18 42 L62 42" opacity="0.85" />
            </svg>
          </div>
        </div>

        {/* bola */}
        <div
          aria-hidden
          className="absolute bottom-[14%] left-[14%] transition-all duration-[650ms] ease-out"
          style={flying ? { transform: "translate(min(46vw,520px), -300px) scale(0.72) rotate(220deg)" } : { transform: "translate(0,0) rotate(0deg)" }}
        >
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full shadow-[0_18px_36px_rgba(0,0,0,0.5)] sm:h-24 sm:w-24" style={{ background: "radial-gradient(circle at 32% 28%, #FFD08A, #FFB040 55%, #E07F1F)" }}>
            <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-[#121418]/45" />
            <span className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-[#121418]/45" />
            <span className="h-[70%] w-[70%] rounded-full border-[3px] border-[#121418]/35" />
          </div>
        </div>

        {/* panel skor */}
        <div className="absolute left-5 top-[52%] rounded-[16px] border border-white/15 bg-[#111318]/85 p-4 backdrop-blur sm:left-8 sm:top-auto sm:bottom-8">
          <p style={{ fontFamily: PIXEL }} className="text-[11px] uppercase tracking-[0.16em] text-[#FFB040]">{roomLabel}</p>
          <h3 className="mt-1 text-lg font-bold sm:text-xl">{title}</h3>
          <p className="mt-1 max-w-[30ch] text-[12.5px] leading-snug text-[#AEB6C2]">{hint}</p>
          <div className="mt-3 flex items-center gap-4 text-[13px] font-bold">
            <span>Score <span style={{ fontFamily: PIXEL }} className="text-[#C6F432]">{score}</span></span>
            <span className="text-[#AEB6C2]">Shots {shots}</span>
            <span className="inline-flex items-center gap-1 text-[#FFB040]"><Flame className="h-4 w-4" /> {streak}</span>
          </div>
          {lastMade !== null && (
            <p style={{ fontFamily: PIXEL }} className={`mt-2 text-[13px] ${lastMade ? "text-[#C6F432]" : "text-[#FF5F57]"}`}>{lastMade ? "SWISH! +2" : "OFF THE WALL"}</p>
          )}
        </div>

        {/* kontrol */}
        <div className="absolute bottom-6 right-5 flex items-center gap-2.5 sm:right-8">
          <button type="button" onClick={reset} aria-label="Reset score" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#111318]/85 backdrop-blur transition hover:border-[#FF5F57] hover:text-[#FF5F57]">
            <RotateCcw className="h-5 w-5" />
          </button>
          <button type="button" onClick={shoot} disabled={flying} className="inline-flex items-center gap-2 rounded-full bg-[#FFB040] px-7 py-3.5 text-[14px] font-bold uppercase tracking-[0.1em] text-[#121418] shadow-[0_16px_36px_rgba(255,176,64,0.35)] transition hover:scale-[1.03] active:scale-95 disabled:opacity-60">
            <Volleyball className="h-5 w-5" /> {flying ? "Flying…" : "Shoot"}
          </button>
        </div>
      </div>
    </section>
  );
}
