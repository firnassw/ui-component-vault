import { useState } from "react";
import { ArrowUpRight, Lock } from "lucide-react";

interface VonderMemoryProps { title?: string; privacyLine?: string; }

const NODES = [
  { id: "brief", x: 180, y: 130, label: "Morning brief" }, { id: "people", x: 420, y: 80, label: "People" },
  { id: "ideas", x: 660, y: 150, label: "Ideas" }, { id: "places", x: 300, y: 300, label: "Places" },
  { id: "decisions", x: 560, y: 320, label: "Decisions" }, { id: "reflect", x: 800, y: 300, label: "Reflection" },
  { id: "you", x: 490, y: 205, label: "You" },
];
const EDGES: [string, string][] = [["you", "brief"], ["you", "people"], ["you", "ideas"], ["you", "places"], ["you", "decisions"], ["brief", "people"], ["ideas", "decisions"], ["decisions", "reflect"], ["places", "brief"]];

export default function VonderMemory({ title = "A living map of your mind", privacyLine = "Your data stays yours — encrypted, exportable, deletable. Nothing is sold, ever." }: VonderMemoryProps) {
  const [active, setActive] = useState("you");
  const pos = (id: string) => NODES.find((n) => n.id === id)!;
  return (
    <section style={{ fontFamily: "'Zalando Sans',Helvetica,Arial,sans-serif" }} className="bg-[#0F0F0F] px-4 py-20 text-[#EFEEE9] md:px-6 md:py-32">
      <div className="mx-auto max-w-[1440px]">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#EFEEE9]/50">05 — Memory Graph</p>
        <h2 style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="mt-6 max-w-[900px] text-[clamp(42px,6vw,88px)] leading-[0.98]">
          {title.replace(" of your mind","")} <em className="italic">of your mind</em>
        </h2>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[12px] font-medium uppercase tracking-[0.18em] text-[#EFEEE9]/70">
          <span>Morning Brief</span><span className="text-[#0034DE]">·</span><span>Daily Summary</span><span className="text-[#0034DE]">·</span><span>Weekly Reflection</span>
        </div>
        <div className="relative mt-12 border border-[#EFEEE9]/15 bg-[#161616]">
          <svg viewBox="0 0 980 420" className="block w-full">
            {EDGES.map(([a, b]) => (
              <line key={a + b} x1={pos(a).x} y1={pos(a).y} x2={pos(b).x} y2={pos(b).y}
                stroke={active === a || active === b ? "#0034DE" : "#EFEEE9"} strokeOpacity={active === a || active === b ? 0.9 : 0.18} strokeWidth="1.5" />
            ))}
            {NODES.map((n) => (
              <g key={n.id} onClick={() => setActive(n.id)} className="cursor-pointer">
                <circle cx={n.x} cy={n.y} r={n.id === "you" ? 34 : 22} fill={active === n.id ? "#0034DE" : "#1C1F21"} stroke="#EFEEE9" strokeOpacity="0.5" />
                <circle cx={n.x} cy={n.y} r="4" fill="#EFEEE9" />
                <text x={n.x} y={n.y + (n.id === "you" ? 58 : 46)} textAnchor="middle" fill="#EFEEE9" fontSize="15" style={{ fontFamily: "'GT Canon',Georgia,serif", fontStyle: "italic" }}>{n.label}</text>
              </g>
            ))}
          </svg>
          <p className="absolute bottom-4 left-5 text-[12px] uppercase tracking-[0.16em] text-[#EFEEE9]/45">Selected — {pos(active).label}</p>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-center">
          <p className="flex max-w-[640px] gap-3 text-[17px] leading-[1.65] text-[#EFEEE9]/75 md:col-span-8">
            <Lock size={20} className="mt-1 shrink-0 text-[#0034DE]" /> {privacyLine}
          </p>
          <a href="#" className="flex w-fit items-center gap-2 rounded-full border border-[#EFEEE9]/40 px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] transition hover:bg-[#EFEEE9] hover:text-[#0F0F0F] md:col-span-4 md:justify-self-end">
            More on Memory Graph <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
