// Fine Acts — Intro Loader: rebuild bersih dari pengukuran layout, nilai adalah aproksimasi terukur, teks placeholder.
import { useState } from "react";
import { RotateCcw } from "lucide-react";

export type FineActsIntroLoaderProps = { word?: string; label?: string };

export default function FineActsIntroLoader({ word = "FINEACTS", label = "Loading" }: FineActsIntroLoaderProps) {
  const [replay, setReplay] = useState(0);
  return (
    <section className="font-fineacts relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050505] px-6 text-[#FFFFFF]">
      <style>{`@keyframes fa-fall{0%{transform:translateY(-120%);opacity:0}60%{transform:translateY(8%);opacity:1}100%{transform:translateY(0);opacity:1}}`}</style>
      <div key={replay} className="flex" aria-label={word}>
        {word.split("").map((ch, i) => (
          <span key={i} className="text-[64px] font-bold leading-none tracking-tight md:text-[160px]" style={{ animation: `fa-fall 700ms ${i * 90}ms both cubic-bezier(.2,.8,.2,1)` }}>{ch}</span>
        ))}
      </div>
      <p className="mt-8 text-sm uppercase tracking-[0.3em] text-[#AFAFAF]">{label}</p>
      <button onClick={() => setReplay((v) => v + 1)} className="absolute bottom-6 right-6 inline-flex items-center gap-2 rounded-full border border-[#FFFFFF] px-4 py-2 text-sm hover:bg-[#FFFFFF] hover:text-[#050505]"><RotateCcw size={16} /> Replay</button>
    </section>
  );
}
