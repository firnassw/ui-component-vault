// Rove People — clean-room rebuild; just-good-people studio manifesto.
import { useState } from "react";
import { ArrowRight, Heart } from "lucide-react";
export type RovePeopleProps = { ctaLabel?: string };
const DISPLAY = "'RoveOrbitGallant', 'Arial Black', Arial, sans-serif";
const SANS = "Inter, Arial, Helvetica, sans-serif";
const MONO = "'Fragment Mono', ui-monospace, monospace";
const WORDS = ["craft", "curiosity", "collaboration", "emerging technology"];
export default function RovePeople({ ctaLabel = "Get to know us" }: RovePeopleProps) {
  const [word, setWord] = useState(1);
  return (
    <section className="relative overflow-hidden bg-[#FFABFC] text-[#1F004B]" style={{ fontFamily: SANS }}>
      <span aria-hidden className="absolute -right-10 top-10 h-40 w-40 rounded-full bg-[#FFC308]" />
      <span aria-hidden className="absolute bottom-16 left-[6%] hidden h-24 w-24 rounded-[28px] bg-[#53E6D3] rotate-12 lg:block" />
      <div className="relative mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <p style={{ fontFamily: MONO }} className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em]"><Heart className="h-4 w-4 text-[#6B00FF]" fill="currentColor" />The people</p>
        <h2 style={{ fontFamily: DISPLAY }} className="mt-8 max-w-[1050px] text-[clamp(52px,9vw,132px)] font-black uppercase leading-[0.92]">Just good people doing <span className="text-[#6B00FF]">great work.</span></h2>
        <p className="mt-10 max-w-[720px] text-[20px] leading-[1.65] text-[#1F004B]/80">It started as a simple idea. Today it is a core part of how we think: the destination may shift, but curiosity and collaboration stay constant — blending craft with emerging technology to push what is possible.</p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          {WORDS.map((w, i) => <button key={w} onClick={() => setWord(i)} className={"rounded-full px-5 py-3 text-[14px] font-bold transition " + (word === i ? "bg-[#1F004B] text-[#FFC308]" : "bg-[#FDFAE9]/70 hover:bg-[#FDFAE9]")}>{w}</button>)}
          <a href="#" className="ml-auto flex items-center gap-3 rounded-full bg-[#6B00FF] px-7 py-4 text-[15px] font-bold uppercase tracking-[0.08em] text-[#FDFAE9] transition hover:bg-[#1F004B]">{ctaLabel}<ArrowRight className="h-4 w-4 text-[#FFC308]" /></a>
        </div>
      </div>
    </section>
  );
}
