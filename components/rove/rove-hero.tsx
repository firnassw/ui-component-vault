// Rove Hero — clean-room rebuild; violet hero, giant beyond headline, play-reel pill.
import { useState } from "react";
import { Pause, Play, Sparkles } from "lucide-react";
export type RoveHeroProps = { subline?: string; reelLabel?: string };
const DISPLAY = "'RoveOrbitGallant', 'Arial Black', Arial, sans-serif";
const SANS = "Inter, Arial, Helvetica, sans-serif";
const MONO = "'Fragment Mono', ui-monospace, monospace";
export default function RoveHero({ subline = "Pushing ideas past the expected through design, motion, and production.", reelLabel = "Play reel" }: RoveHeroProps) {
  const [playing, setPlaying] = useState(false);
  const [word, setWord] = useState(0);
  const words = ["WORK.", "PLAY."];
  return (
    <section className="relative overflow-hidden bg-[#6B00FF] text-[#FDFAE9]" style={{ fontFamily: SANS }}>
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[#0099FF]/50 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-32 bottom-0 h-[360px] w-[360px] rounded-full bg-[#FFABFC]/40 blur-3xl" />
      <span aria-hidden className="absolute right-[8%] top-16 hidden h-16 w-16 rounded-full border-[14px] border-[#53E6D3] lg:block" />
      <span aria-hidden className="absolute bottom-24 left-[46%] hidden text-[64px] font-black text-[#FFC308] lg:block">✳</span>
      <div className="relative mx-auto max-w-[1440px] px-5 pb-20 pt-14 sm:px-8 lg:px-12 lg:pb-28 lg:pt-20">
        <p style={{ fontFamily: MONO }} className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-[#FFABFC]"><Sparkles className="h-4 w-4 text-[#FFC308]" />Design & motion-led creative studio</p>
        <h1 style={{ fontFamily: DISPLAY }} className="mt-8 max-w-[1050px] text-[clamp(56px,10vw,148px)] font-black uppercase leading-[0.92] tracking-tight">
          Beyond is<br />where we{" "}
          <button onClick={() => setWord(1 - word)} className="text-[#FFC308] underline decoration-[#FFABFC] decoration-[6px] underline-offset-8 transition hover:text-[#FDFAE9]">{words[word]}</button>
        </h1>
        <div className="mt-12 flex flex-wrap items-end justify-between gap-8">
          <p className="max-w-[420px] text-[19px] leading-[1.55] text-[#FDFAE9]/85">{subline}</p>
          <button onClick={() => setPlaying(!playing)} className="group flex items-center gap-4 rounded-full bg-[#1F004B] py-3 pl-3 pr-7 text-[15px] font-bold uppercase tracking-[0.1em] transition hover:bg-[#FDFAE9] hover:text-[#1F004B]">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[#FFABFC] text-[#1F004B]">{playing ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" fill="currentColor" />}</span>
            {playing ? "Pause reel" : reelLabel}
          </button>
        </div>
        <p style={{ fontFamily: MONO }} className="mt-16 text-[11px] uppercase tracking-[0.35em] text-[#FDFAE9]/50">Playwork · Playwork · Playwork</p>
      </div>
    </section>
  );
}
