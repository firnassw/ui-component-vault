// Fine Acts — Spin Wheels: rebuild bersih dari pengukuran layout, nilai adalah aproksimasi terukur, teks placeholder.
import { useState } from "react";
import { RotateCw } from "lucide-react";

export type FineActsSpinWheelsProps = { prompt?: string; leftLabels?: string[]; rightLabels?: string[]; buttonLabel?: string };

function Wheel({ labels, rotation, className }: { labels: string[]; rotation: number; className: string }) {
  return (
    <div className={`absolute h-[420px] w-[420px] rounded-full bg-[#FFFDF0] transition-transform duration-1000 md:h-[560px] md:w-[560px] ${className}`} style={{ transform: `rotate(${rotation}deg)` }}>
      {labels.map((l, i) => { const a = (360 / labels.length) * i; return <span key={l} className="absolute left-1/2 top-1/2 text-sm font-medium uppercase" style={{ transform: `rotate(${a}deg) translateY(-170px) translateX(-50%)` }}>{l}</span>; })}
    </div>
  );
}

export default function FineActsSpinWheels({ prompt = "Not sure where to start? Spin for a direction.", leftLabels = ["Brand", "Web", "Social", "Film", "Print", "Events"], rightLabels = ["Bold", "Playful", "Minimal", "Loud", "Warm", "Strange"], buttonLabel = "Spin" }: FineActsSpinWheelsProps) {
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState("");
  const spin = () => { const next = rotation + 720 + Math.floor(Math.random() * 360); setRotation(next); setResult(`${leftLabels[next % leftLabels.length]} + ${rightLabels[next % rightLabels.length]}`); };
  return (
    <section className="font-fineacts relative overflow-hidden bg-[#FFFF4F] px-6 pt-16 text-[#050505]">
      <p className="relative z-10 max-w-xl text-3xl leading-tight md:text-4xl">{prompt}</p>
      {result && <p className="relative z-10 mt-4 text-sm font-bold uppercase">{result}</p>}
      <div className="relative mt-10 h-[460px] md:h-[560px]">
        <Wheel labels={leftLabels} rotation={rotation} className="left-0 top-10" />
        <Wheel labels={rightLabels} rotation={-rotation} className="right-0 top-10 hidden sm:block" />
        <button onClick={spin} className="absolute left-1/2 top-1/2 z-10 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1 rounded-full bg-[#050505] text-sm font-bold uppercase text-[#FFFFFF]"><RotateCw size={20} />{buttonLabel}</button>
      </div>
    </section>
  );
}
