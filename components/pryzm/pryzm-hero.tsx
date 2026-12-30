import { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

export interface PryzmHeroProps { headline?: string; body?: string; badge?: string; }

const TILES = [
  { name: "Pearl Grid, Iridescent", tag: "Halftone", cls: "left-[12%] top-[6%] h-[150px] w-[210px]", bg: "linear-gradient(135deg,#E5E5E5,#F5C6E8 55%,#A8C8F0)" },
  { name: "Green Mist, Moss", tag: "Photo & Grain", cls: "left-[30%] top-[16%] h-[280px] w-[220px]", bg: "radial-gradient(circle at 50% 62%,#1d3a24,#4d7a52 45%,#9fc4a4)" },
  { name: "Scanline, Moss", tag: "Photo & Scanlines", cls: "right-[12%] top-[5%] h-[210px] w-[240px]", bg: "repeating-linear-gradient(0deg,#3a4a38 0 3px,#7d9070 3px 6px,#d8e2c8 6px 8px)" },
  { name: "Dot Fade, Violet", tag: "Halftone", cls: "left-[10%] top-[44%] h-[140px] w-[210px]", bg: "radial-gradient(circle at 70% 50%,#5B74EB,#171717 68%)" },
  { name: "Fluted Ember, Rust", tag: "Fluted Glass", cls: "left-[50%] top-[36%] h-[170px] w-[250px]", bg: "repeating-linear-gradient(90deg,#FE6E00 0 18px,#8f1d04 18px 34px,#2a0a3a 34px 48px)" },
  { name: "Bloom Blur, Blush", tag: "Photo & Grain", cls: "right-[13%] top-[42%] h-[240px] w-[220px]", bg: "radial-gradient(circle at 42% 42%,#fff3e2,#f4a988 48%,#c96a7a)" },
];

export default function PryzmHero({ headline = "Backgrounds nobody else has, in seconds", body = "Blend gradients, glass, and grain into unique backgrounds and animated loops.", badge = "New: share a look, remix a link" }: PryzmHeroProps) {
  const [picked, setPicked] = useState("Fluted Ember, Rust");
  return (
    <section className="relative w-full overflow-hidden bg-[#0A0A0A] text-[#FAFAFA]" style={{ fontFamily: "Inter, Helvetica, Arial, sans-serif" }}>
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        {TILES.map((t) => (
          <figure key={t.name} className={"absolute " + t.cls}>
            <div className="h-full w-full rounded-[14px]" style={{ background: t.bg }} />
            <figcaption className="mt-[8px] text-[12px] text-[#E5E5E5]" style={{ fontFamily: "'Geist Mono', ui-monospace, monospace" }}>
              {t.name}<span className="block text-[#A1A1A1]">{t.tag}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="relative mx-auto flex min-h-[720px] max-w-[1440px] flex-col justify-end px-[16px] pb-[56px] pt-[420px] md:px-[40px] lg:min-h-[900px] lg:pt-[560px]">
        <div className="grid items-end gap-[32px] lg:grid-cols-[1.4fr_1fr]">
          <div>
            <span className="mb-[22px] inline-flex items-center gap-[8px] rounded-full border border-[#262626] bg-[#171717] px-[14px] py-[7px] text-[13px] text-[#E5E5E5]">
              <Sparkles size={14} />{badge}
            </span>
            <h1 className="max-w-[680px] text-[clamp(40px,5.4vw,76px)] font-semibold leading-[1.04] tracking-[-0.02em]" style={{ fontFamily: "Poppins, Helvetica, Arial, sans-serif" }}>{headline}</h1>
          </div>
          <div>
            <p className="max-w-[380px] text-[16px] leading-[1.6] text-[#A1A1A1]">{body}</p>
            <div className="mt-[24px] flex flex-wrap gap-[10px]">
              <a href="#" className="flex items-center gap-[8px] rounded-[8px] bg-[#FAFAFA] px-[20px] py-[12px] text-[15px] font-medium text-[#0A0A0A] transition hover:bg-[#E5E5E5]">Open studio<ArrowRight size={16} /></a>
              <a href="#" className="rounded-[8px] border border-[#262626] bg-[#171717] px-[20px] py-[12px] text-[15px] transition hover:border-[#A1A1A1]">Browse inspiration</a>
            </div>
            <div className="mt-[22px] flex flex-wrap gap-[6px] lg:hidden">
              {TILES.map((t) => (
                <button key={t.name} type="button" onClick={() => setPicked(t.name)} aria-pressed={picked === t.name}
                  className={"rounded-full border px-[12px] py-[6px] text-[12px] " + (picked === t.name ? "border-[#FAFAFA] text-[#FAFAFA]" : "border-[#262626] text-[#A1A1A1]")}>{t.name}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
