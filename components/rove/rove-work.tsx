// Rove Work — clean-room rebuild; featured work colour-block grid.
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
export type RoveWorkProps = { heading?: string; ctaLabel?: string };
const DISPLAY = "'RoveOrbitGallant', 'Arial Black', Arial, sans-serif";
const SANS = "Inter, Arial, Helvetica, sans-serif";
const MONO = "'Fragment Mono', ui-monospace, monospace";
const PROJECTS = [
  { name: "NOBULL", tag: "Brand film", bg: "#1F004B", fg: "#FFC308" },
  { name: "Google", tag: "Motion system", bg: "#0099FF", fg: "#FDFAE9" },
  { name: "Freeform", tag: "Broadcast package", bg: "#FFABFC", fg: "#1F004B" },
  { name: "Juicy Juice", tag: "Character world", bg: "#FFC308", fg: "#1F004B" },
  { name: "Spotify", tag: "Campaign motion", bg: "#53E6D3", fg: "#1F004B" },
  { name: "Sandbox", tag: "Experiments", bg: "#6B00FF", fg: "#FDFAE9" },
];
export default function RoveWork({ heading = "Featured work", ctaLabel = "See all work" }: RoveWorkProps) {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-[#FDFAE9] text-[#1F004B]" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 style={{ fontFamily: DISPLAY }} className="text-[clamp(44px,7vw,96px)] font-black uppercase leading-[0.95]">{heading}<span className="text-[#6B00FF]">.</span></h2>
          <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.3em] text-[#6B00FF]">Want more?</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <button key={p.name} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)} className="group overflow-hidden rounded-[28px] text-left transition-transform hover:-translate-y-1" style={{ background: p.bg, color: p.fg }}>
              <span className="flex h-[240px] flex-col justify-between p-7">
                <span className="flex items-center justify-between"><span style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.25em] opacity-80">{p.tag}</span><ArrowUpRight className="h-6 w-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
                <span style={{ fontFamily: DISPLAY }} className="text-[clamp(34px,4vw,52px)] font-black uppercase leading-none">{p.name}</span>
              </span>
              <span className={"block h-2 transition-all " + (active === i ? "bg-[#FFABFC]" : "bg-transparent")} />
            </button>
          ))}
        </div>
        <a href="#" className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#1F004B] px-7 py-4 text-[15px] font-bold text-[#FDFAE9] transition hover:bg-[#6B00FF]">{ctaLabel}<ArrowRight className="h-4 w-4 text-[#FFC308]" /></a>
      </div>
    </section>
  );
}
