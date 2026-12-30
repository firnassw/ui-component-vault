import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export interface PryzmRemixProps { headline?: string; body?: string; eyebrow?: string; }

const LOOKS = [
  { name: "Ink Facet", desc: "A magenta beam blooming behind fluted glass, sliced into fine vertical bars.", tags: ["gradient", "beam", "glass"], pro: true, bg: "repeating-linear-gradient(90deg,#2a0a3a 0 12px,#d81b8c 12px 22px,#171717 22px 36px)" },
  { name: "Undergrowth", desc: "A figure blurred among dark leaves, soft and nearly out of focus.", tags: ["grain"], pro: false, bg: "radial-gradient(circle at 50% 60%,#3d5a3a,#101a10 70%)" },
  { name: "Pewter Fade", desc: "A wash of cool blue lit by a warm bloom, blurred into a dreamlike square.", tags: ["grain"], pro: true, bg: "radial-gradient(circle at 72% 30%,#f4c988,#5a7a9a 55%,#22344a)" },
  { name: "Pewter Stock", desc: "A lone figure adrift in a grainy green haze, moody and quietly cinematic.", tags: ["grain"], pro: true, bg: "radial-gradient(circle at 46% 54%,#9fc4a4,#2c4a34 62%,#0e1a12)" },
  { name: "Violets", desc: "Violets blurred behind frosted glass, bleeding colour through grain.", tags: ["glass", "grain", "aberration"], pro: false, bg: "radial-gradient(circle at 30% 70%,#8a5aff,#3a1a6a 58%,#12081f)" },
  { name: "Bright Spark", desc: "A hot magenta burst under frosted glass, softened with grain.", tags: ["glass", "grain"], pro: false, bg: "radial-gradient(circle at 50% 50%,#ffd7f2,#e83a9a 46%,#4a0a2e)" },
  { name: "Soft Blend", desc: "A quiet indigo-to-blue blend with just a whisper of grain.", tags: ["grain"], pro: false, bg: "linear-gradient(130deg,#1a1a5e,#00A5EF)" },
  { name: "Purple Haze", desc: "A soft violet glow behind frosted glass, finished with fine film grain.", tags: ["glass", "grain"], pro: true, bg: "radial-gradient(circle at 60% 36%,#c9a8ff,#5a3a9a 56%,#1c1033)" },
];

export default function PryzmRemix({ headline = "Never start from a blank canvas", body = "Click any look to remix it in the studio and make it your own.", eyebrow = "Remix" }: PryzmRemixProps) {
  const [picked, setPicked] = useState(LOOKS[0].name);
  return (
    <section className="w-full bg-[#0A0A0A] text-[#FAFAFA]" style={{ fontFamily: "Inter, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto max-w-[1440px] px-[16px] py-[80px] md:px-[40px] md:py-[120px]">
        <p className="mb-[16px] text-[13px] uppercase tracking-[0.2em] text-[#A1A1A1]" style={{ fontFamily: "'Geist Mono', ui-monospace, monospace" }}>{eyebrow}</p>
        <div className="flex flex-wrap items-end justify-between gap-[20px]">
          <h2 className="max-w-[720px] text-[clamp(36px,4.6vw,64px)] font-semibold leading-[1.05] tracking-[-0.02em]" style={{ fontFamily: "Poppins, Helvetica, Arial, sans-serif" }}>{headline}</h2>
          <div>
            <p className="max-w-[340px] text-[16px] leading-[1.6] text-[#A1A1A1]">{body}</p>
            <a href="#" className="mt-[14px] inline-flex items-center gap-[6px] text-[15px] underline decoration-[#262626] underline-offset-4 hover:decoration-[#FAFAFA]">Browse inspiration<ArrowUpRight size={15} /></a>
          </div>
        </div>
        <div className="mt-[48px] grid gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
          {LOOKS.map((look) => (
            <button key={look.name} type="button" onClick={() => setPicked(look.name)} aria-pressed={picked === look.name} className="group text-left">
              <span className={"relative block h-[210px] overflow-hidden rounded-[14px] border transition " + (picked === look.name ? "border-[#FAFAFA]" : "border-transparent")} style={{ background: look.bg }}>
                {look.pro && <span className="absolute left-[12px] top-[12px] rounded-full bg-[#0A0A0A]/70 px-[10px] py-[4px] text-[11px] font-medium text-[#FAFAFA]">Pro</span>}
                <span className="absolute bottom-[12px] right-[12px] rounded-full bg-[#FAFAFA] px-[12px] py-[6px] text-[12px] font-medium text-[#0A0A0A] opacity-0 transition group-hover:opacity-100">{picked === look.name ? "Remixing" : "Remix"}</span>
              </span>
              <span className="mt-[14px] block text-[17px] font-medium">{look.name}</span>
              <span className="mt-[5px] block text-[14px] leading-[1.55] text-[#A1A1A1]">{look.desc}</span>
              <span className="mt-[10px] flex flex-wrap gap-[6px]">
                {look.tags.map((t) => <span key={t} className="rounded-full border border-[#262626] px-[10px] py-[3px] text-[11px] text-[#A1A1A1]" style={{ fontFamily: "'Geist Mono', ui-monospace, monospace" }}>{t}</span>)}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
