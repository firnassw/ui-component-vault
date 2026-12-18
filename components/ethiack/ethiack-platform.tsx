// Platform — rebuild bersih (clean room) dari section Ethiack; teks placeholder, tanpa aset asli.
// Perkiraan: pola pixel/scanline dan ilustrasi diganti CSS/div, bukan gambar situs asli.

import { ArrowRight } from "lucide-react";

export type EthiackPlatformProps = { eyebrow?: string; title?: string; paragraph?: string; ctaLabel?: string };
const BARS = [38, 55, 44, 70, 62, 86, 74, 95];
const CHIPS = ["assets found", "validated risks", "fixes verified"];

export default function EthiackPlatform({ eyebrow = "The platform", title = "One console for continuous hacking", paragraph = "Placeholder paragraph introducing the dashboard where discovery, testing, and remediation live together.", ctaLabel = "Meet the Platform" }: EthiackPlatformProps) {
  return (
    <section className="font-ethiack bg-[#07110F] px-6 py-20 text-center text-[#FFFFFF] md:py-32" style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(99,242,138,0.05) 0 1px, transparent 1px 26px)" }}>
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-[#CFF7D8]">{"// "}{eyebrow}</p>
        <h2 className="font-ethiack-pixel mx-auto mt-6 max-w-3xl text-4xl uppercase leading-tight text-[#63F28A] md:text-6xl">{title}</h2>
        <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-[#FFFFFF]/70">{paragraph}</p>
        <a href="#" className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#63F28A] px-7 py-3.5 font-semibold text-[#041613] hover:opacity-90">{ctaLabel}<ArrowRight className="h-4 w-4" /></a>
        <div className="mx-auto mt-16 w-[80%] rounded-[24px] border border-[#FFFFFF]/15 bg-[#041613] p-3 shadow-2xl">
          <div className="flex gap-2 px-2 pb-3"><span className="h-3 w-3 rounded-full bg-[#FF1F2C]" /><span className="h-3 w-3 rounded-full bg-[#CFF7D8]" /><span className="h-3 w-3 rounded-full bg-[#63F28A]" /></div>
          <div className="grid overflow-hidden rounded-[16px] bg-[#07110F] text-left md:grid-cols-[180px_1fr]">
            <aside className="hidden space-y-3 border-r border-[#FFFFFF]/10 p-5 md:block">
              {["Overview", "Assets", "Findings", "Reports"].map((item, i) => (
                <p key={item} className={`rounded-lg px-3 py-2 font-mono text-xs ${i === 0 ? "bg-[#63F28A] text-[#041613]" : "text-[#FFFFFF]/60"}`}>{item}</p>
              ))}
            </aside>
            <div className="p-6">
              <div className="flex flex-wrap gap-3">
                {CHIPS.map((chip) => <span key={chip} className="rounded-full border border-[#63F28A]/40 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-[#CFF7D8]">{chip}</span>)}
              </div>
              <div className="mt-8 flex h-44 items-end gap-3 border-b border-[#FFFFFF]/10">
                {BARS.map((h, i) => <div key={i} className="flex-1 rounded-t-md bg-[#63F28A]" style={{ height: `${h}%`, opacity: 0.35 + i * 0.09 }} />)}
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-widest text-[#FFFFFF]/40">exposure trend · placeholder data</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
