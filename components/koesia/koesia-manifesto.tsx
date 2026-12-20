// Manifesto — rebuild bersih (clean room) dari statement Koèsia; teks placeholder.
// Fondo cacao scuro, headline raksasa dua frasi, paragrafo e CTA essenza.

import { ArrowUpRight } from "lucide-react";

export type KoesiaManifestoProps = {
  headline?: string;
  accent?: string;
  body?: string;
  ctaLabel?: string;
};

export default function KoesiaManifesto({
  headline = "Generare, non produrre.",
  accent = "Progettare, non replicare.",
  body = "La tecnologia additiva apre possibilità nuove. L'artigianalità le rende vive. Da questo incontro nascono prodotti unici, configurabili, pensati per adattarsi allo spazio, al progetto e a chi lo vivrà.",
  ctaLabel = "Scopri l'essenza",
}: KoesiaManifestoProps) {
  return (
    <section className="relative overflow-hidden bg-[#37231B] text-[#FAF5EB]" style={{ fontFamily: "'Mundial', 'Saans', system-ui, sans-serif" }}>
      <div aria-hidden className="pointer-events-none absolute -right-24 top-0 flex gap-3 opacity-25">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className="block h-[420px] w-16 rounded-full bg-[#725740]" style={{ transform: `translateY(${i % 2 ? 40 : -20}px)` }} />
        ))}
      </div>
      <div className="relative mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B6AD9E]">Manifesto</p>
        <h2 className="mt-8 max-w-[980px] text-[11vw] font-medium leading-[1.02] tracking-tight sm:text-6xl md:text-[88px]">
          {headline} <span className="text-[#B6AD9E]">{accent}</span>
        </h2>
        <div className="mt-14 flex flex-wrap items-end justify-between gap-10">
          <p className="max-w-[560px] text-lg leading-relaxed text-[#FAF5EB]/80">{body}</p>
          <a href="#" className="inline-flex items-center gap-2 rounded-full bg-[#FAF5EB] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#37231B] transition hover:bg-[#B6AD9E]">
            {ctaLabel}<ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
