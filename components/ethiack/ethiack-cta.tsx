// CTA — rebuild bersih (clean room) dari section Ethiack; teks placeholder, tanpa aset asli.
// Perkiraan: pola pixel/scanline dan ilustrasi diganti CSS/div, bukan gambar situs asli.

import { ArrowRight } from "lucide-react";

export type EthiackCtaProps = { lineOne?: string; lineTwo?: string; ctaLabel?: string; note?: string };
const LINES = ["$ hackian --target perimeter", "scan complete · findings validated", "patch · retest · repeat"];

export default function EthiackCta({ lineOne = "Start hacking", lineTwo = "yourself today", ctaLabel = "Try Ethiack", note = "Free trial · no credit card · cancel anytime" }: EthiackCtaProps) {
  return (
    <section className="font-ethiack relative overflow-hidden bg-[#041613] px-6 py-20 text-center text-[#FFFFFF] md:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 flex flex-col justify-between p-8 text-left font-mono text-xs leading-loose text-[#63F28A]/15">
        {[...LINES, ...LINES].map((line, i) => <p key={i} className={i % 2 ? "text-right" : ""}>{line}</p>)}
      </div>
      <div className="relative mx-auto max-w-5xl">
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-[#CFF7D8]">{"// get started"}</p>
        <h2 className="font-ethiack-pixel mt-8 text-5xl uppercase leading-[1.05] md:text-7xl">
          <span className="block">{lineOne}</span>
          <span className="block bg-gradient-to-r from-[#63F28A] to-[#CFF7D8] bg-clip-text text-transparent">{lineTwo}</span>
        </h2>
        <a href="#" className="mt-12 inline-flex items-center gap-2 rounded-full bg-[#63F28A] px-9 py-4 text-lg font-bold text-[#041613] hover:opacity-90">{ctaLabel}<ArrowRight className="h-5 w-5" /></a>
        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.25em] text-[#FFFFFF]/50">{note}</p>
      </div>
    </section>
  );
}
