// Footer — rebuild bersih (clean room) dari section Ethiack; teks placeholder, tanpa aset asli.
// Perkiraan: pola pixel/scanline dan ilustrasi diganti CSS/div, bukan gambar situs asli.

import { AtSign, Globe, MessageCircle, ShieldCheck } from "lucide-react";

export type EthiackFooterProps = { word?: string; subtitle?: string; primaryLabel?: string; secondaryLabel?: string; links?: string[]; credit?: string };

export default function EthiackFooter({ word = "ACTIVATE", subtitle = "Placeholder closing line inviting teams to switch on continuous security testing.", primaryLabel = "Try Ethiack", secondaryLabel = "Book a Demo", links = ["Privacy", "Terms", "Security", "Status"], credit = "© placeholder company" }: EthiackFooterProps) {
  const socials = [Globe, AtSign, MessageCircle];
  return (
    <footer className="font-ethiack relative overflow-hidden bg-[#63F28A] px-6 py-20 text-[#041613] md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-start justify-between gap-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#041613]/30 px-4 py-2 font-mono text-[11px] uppercase tracking-widest"><ShieldCheck className="h-4 w-4" /> ISO 27001</span>
          <div className="flex flex-col gap-3">
            {socials.map((Icon, i) => (
              <a key={i} href="#" aria-label="Social link" className="grid h-11 w-11 place-items-center rounded-full border border-[#041613]/30 hover:bg-[#041613] hover:text-[#63F28A]"><Icon className="h-5 w-5" /></a>
            ))}
          </div>
        </div>
        <h2 className="font-ethiack-pixel mt-10 w-full text-center text-6xl leading-none tracking-tight md:text-[200px]">{word}</h2>
        <p className="mx-auto mt-8 max-w-xl text-center text-lg leading-relaxed text-[#041613]/80">{subtitle}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href="#" className="rounded-full bg-[#041613] px-8 py-4 font-bold text-[#FFFFFF] hover:opacity-90">{primaryLabel}</a>
          <a href="#" className="rounded-full border-2 border-[#041613] px-8 py-4 font-bold hover:bg-[#041613]/10">{secondaryLabel}</a>
        </div>
        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-[#041613]/20 pt-6 font-mono text-[11px] uppercase tracking-widest">
          <nav className="flex flex-wrap gap-6">{links.map((l) => <a key={l} href="#" className="hover:underline">{l}</a>)}</nav>
          <p>{credit}</p>
        </div>
      </div>
    </footer>
  );
}
