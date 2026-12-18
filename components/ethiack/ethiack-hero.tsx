// Hero — rebuild bersih (clean room) dari section Ethiack; teks placeholder, tanpa aset asli.
// Perkiraan: pola pixel/scanline dan ilustrasi diganti CSS/div, bukan gambar situs asli.

import { Plus } from "lucide-react";

export type EthiackHeroProps = { title?: string; paragraph?: string; ctaLabel?: string; badgeLabel?: string };

export default function EthiackHero({ title = "Hack yourself\nbefore others do", paragraph = "Placeholder copy about continuously testing your external attack surface, so weaknesses are found and fixed before someone else finds them.", ctaLabel = "Start testing", badgeLabel = "TEST" }: EthiackHeroProps) {
  return (
    <section className="font-ethiack relative overflow-hidden bg-[#041613] px-6 py-20 text-[#FFFFFF] md:py-32" style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(99,242,138,0.05) 0 1px, transparent 1px 28px), repeating-linear-gradient(90deg, rgba(99,242,138,0.05) 0 1px, transparent 1px 28px)" }}>
      <span className="absolute left-[8%] top-16 hidden font-mono text-[11px] uppercase tracking-widest text-[#FF1F2C] md:block">exposed port</span>
      <span className="absolute right-[18%] top-32 hidden font-mono text-[11px] uppercase tracking-widest text-[#FF1F2C] md:block">weak config</span>
      <span className="absolute bottom-24 left-[38%] hidden font-mono text-[11px] uppercase tracking-widest text-[#FF1F2C] md:block">shadow asset</span>
      <div className="relative mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.4fr_1fr] md:items-end">
        <div>
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-[#CFF7D8]">{"// continuous security testing"}</p>
          <h1 className="font-ethiack-pixel text-5xl leading-[1.02] text-[#63F28A] md:text-7xl">
            {title.split("\n").map((line) => <span key={line} className="block">{line}</span>)}
          </h1>
          <a href="#" className="mt-10 inline-flex items-center gap-3 rounded-xl border border-[#63F28A] py-2 pl-6 pr-2 font-semibold text-[#63F28A] transition hover:bg-[#63F28A]/10">
            {ctaLabel}<span className="grid h-9 w-9 place-items-center rounded-lg bg-[#63F28A] text-[#041613]"><Plus className="h-5 w-5" /></span>
          </a>
        </div>
        <p className="max-w-md text-lg leading-relaxed text-[#FFFFFF]/80">{paragraph}</p>
      </div>
      <div className="relative mx-auto mt-16 flex max-w-6xl justify-end">
        <div className="w-64 rounded-[20px] border border-[#FF1F2C] bg-[#07110F] p-5" style={{ animation: "bounce 3s ease-in-out infinite" }}>
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#FFFFFF]/50">simulated attack</p>
          <p className="mt-2 text-sm text-[#FFFFFF]/80">Placeholder finding card with a red call to action.</p>
          <button className="mt-4 w-full rounded-lg bg-[#FF1F2C] py-2.5 font-mono text-sm font-bold tracking-widest text-[#FFFFFF]">{badgeLabel}</button>
        </div>
      </div>
    </section>
  );
}
