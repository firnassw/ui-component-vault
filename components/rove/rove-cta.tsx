// Rove CTA — clean-room rebuild; ready-to-rove closing call.
import { useState } from "react";
import { ArrowUpRight, Rocket } from "lucide-react";
export type RoveCtaProps = { heading?: string; ctaLabel?: string };
const DISPLAY = "'RoveOrbitGallant', 'Arial Black', Arial, sans-serif";
const SANS = "Inter, Arial, Helvetica, sans-serif";
const MONO = "'Fragment Mono', ui-monospace, monospace";
export default function RoveCta({ heading = "Ready to rove with us?", ctaLabel = "Let's talk" }: RoveCtaProps) {
  const [hover, setHover] = useState(false);
  return (
    <section className="relative overflow-hidden bg-[#0099FF] text-[#FDFAE9]" style={{ fontFamily: SANS }}>
      <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-[380px] w-[380px] rounded-full bg-[#6B00FF]/60 blur-3xl" />
      <span aria-hidden className="absolute right-[10%] top-14 hidden text-[72px] font-black text-[#FFC308] lg:block">✳</span>
      <div className="relative mx-auto max-w-[1200px] px-5 py-20 text-center sm:px-8 lg:py-28">
        <p style={{ fontFamily: MONO }} className="flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.35em] text-[#FDFAE9]/80"><Rocket className="h-4 w-4 text-[#FFC308]" />New project?</p>
        <h2 style={{ fontFamily: DISPLAY }} className="mx-auto mt-8 max-w-[900px] text-[clamp(52px,9vw,128px)] font-black uppercase leading-[0.92]">{heading}</h2>
        <a href="#" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} className={"mt-12 inline-flex items-center gap-4 rounded-full px-10 py-5 text-[18px] font-black uppercase tracking-[0.08em] transition " + (hover ? "bg-[#FFC308] text-[#1F004B]" : "bg-[#1F004B] text-[#FDFAE9]")}>
          {ctaLabel}<ArrowUpRight className="h-6 w-6" />
        </a>
        <p style={{ fontFamily: MONO }} className="mt-10 text-[11px] uppercase tracking-[0.3em] text-[#FDFAE9]/70">Design · Animation · Live action</p>
      </div>
    </section>
  );
}
