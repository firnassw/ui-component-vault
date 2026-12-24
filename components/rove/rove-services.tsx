// Rove Services — clean-room rebuild; capabilities accordion with tag chips.
import { useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
export type RoveServicesProps = { heading?: string; body?: string };
const DISPLAY = "'RoveOrbitGallant', 'Arial Black', Arial, sans-serif";
const SANS = "Inter, Arial, Helvetica, sans-serif";
const MONO = "'Fragment Mono', ui-monospace, monospace";
const SERVICES = [
  { name: "Design & Animation", line: "Story-led design systems and motion that bring ideas to life — intentional, flexible, built to move.", tags: ["Art Direction", "Illustration", "2D Motion", "3D Motion", "Character", "UI", "Identity"], color: "#6B00FF" },
  { name: "Strategy & Story", line: "We find the idea underneath the brief, then build the story that makes it land.", tags: ["Concept Development", "Scripting", "Storyboarding"], color: "#0099FF" },
  { name: "Live Action", line: "Crafted production that translates ideas into real-world moments, directed and produced with precision.", tags: ["Directing", "Production"], color: "#FFABFC" },
  { name: "Post & Finishing", line: "Where everything comes together — every frame refined, shaped and elevated until it feels complete.", tags: ["Editing", "Color", "Sound", "VFX"], color: "#FFC308" },
];
export default function RoveServices({ heading = "Services & Capabilities", body = "Exploring ideas beyond style, discipline, and format, from concept through production." }: RoveServicesProps) {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-[#FDFAE9] text-[#1F004B]" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 style={{ fontFamily: DISPLAY }} className="text-[clamp(42px,6vw,84px)] font-black uppercase leading-[0.95] lg:col-span-8">{heading}</h2>
          <p className="self-end text-[18px] leading-[1.6] text-[#1F004B]/70 lg:col-span-4">{body}</p>
        </div>
        <div className="mt-14 grid gap-3">
          {SERVICES.map((s, i) => (
            <div key={s.name} className="overflow-hidden rounded-[28px] border-2 transition" style={{ borderColor: open === i ? s.color : "#1F004B22", background: open === i ? "#FFFFFF" : "transparent" }}>
              <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center gap-5 p-6 text-left sm:p-8">
                <span style={{ fontFamily: MONO }} className="text-[12px] text-[#6B00FF]">0{i + 1}</span>
                <span style={{ fontFamily: DISPLAY }} className="flex-1 text-[clamp(26px,4vw,48px)] font-black uppercase leading-none">{s.name}</span>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-[#FDFAE9]" style={{ background: s.color }}>{open === i ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}</span>
              </button>
              {open === i && (
                <div className="grid gap-6 px-6 pb-8 sm:px-8 lg:grid-cols-2">
                  <p className="max-w-[520px] text-[17px] leading-[1.65] text-[#1F004B]/75">{s.line}</p>
                  <div>
                    <div className="flex flex-wrap gap-2">{s.tags.map(t => <span key={t} className="rounded-full border border-[#1F004B]/20 px-4 py-2 text-[13px] font-semibold">{t}</span>)}</div>
                    <a href="#" className="mt-6 inline-flex items-center gap-2 text-[14px] font-bold uppercase tracking-[0.08em] text-[#6B00FF]">See more work<ArrowUpRight className="h-4 w-4" /></a>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
