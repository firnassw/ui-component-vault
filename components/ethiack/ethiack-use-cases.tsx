// Use cases — rebuild bersih (clean room) dari section Ethiack; teks placeholder, tanpa aset asli.
// Perkiraan: pola pixel/scanline dan ilustrasi diganti CSS/div, bukan gambar situs asli.

import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export type EthiackUseCase = { title: string; text: string };
export type EthiackUseCasesProps = { title?: string; cases?: EthiackUseCase[]; ctaLabel?: string };

export default function EthiackUseCases({ title = "Built for teams\nthat ship fast", cases = [{ title: "Cloud migration", text: "Placeholder text on catching exposure created during a move to the cloud." }, { title: "M&A diligence", text: "Placeholder text on assessing an acquired perimeter quickly." }, { title: "Compliance proof", text: "Placeholder text on evidence for auditors and customers." }, { title: "Shadow IT", text: "Placeholder text on finding forgotten services and domains." }, { title: "Vendor risk", text: "Placeholder text on watching third-party attack surface." }, { title: "Red team support", text: "Placeholder text on continuous coverage between exercises." }], ctaLabel = "Explore use cases" }: EthiackUseCasesProps) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section className="font-ethiack bg-[#041613] px-6 py-20 text-[#FFFFFF] md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-[#63F28A]">{"// use cases"}</p>
        <h2 className="font-ethiack-pixel mt-6 text-4xl leading-tight md:text-6xl">{title.split("\n").map((l) => <span key={l} className="block">{l}</span>)}</h2>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c, i) => (
            <article key={c.title} tabIndex={0} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)} onFocus={() => setActive(i)} className={`min-h-[220px] cursor-pointer rounded-[20px] p-7 transition-colors duration-300 ${active === i ? "bg-[#6C5CE7]" : "bg-[#0A1F1A]"}`}>
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-2xl font-semibold">{c.title}</h3>
                <ArrowUpRight className="h-6 w-6 shrink-0 text-[#63F28A]" />
              </div>
              <p className={`mt-5 leading-relaxed text-[#FFFFFF]/80 transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`}>{c.text}</p>
            </article>
          ))}
        </div>
        <a href="#" className="mt-12 inline-flex items-center gap-2 rounded-full border border-[#63F28A] px-7 py-3.5 font-semibold text-[#63F28A] hover:bg-[#63F28A]/10">{ctaLabel}<ArrowRight className="h-4 w-4" /></a>
      </div>
    </section>
  );
}
