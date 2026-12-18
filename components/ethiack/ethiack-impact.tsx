// Impact — rebuild bersih (clean room) dari section Ethiack; teks placeholder, tanpa aset asli.
// Perkiraan: pola pixel/scanline dan ilustrasi diganti CSS/div, bukan gambar situs asli.

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export type EthiackImpactCase = { customer: string; caseTitle: string; statOne: string; statTwo: string };
export type EthiackImpactProps = { title?: string; cases?: EthiackImpactCase[]; linkLabel?: string };

export default function EthiackImpact({ title = "Impact in the field", cases = [{ customer: "Northwind Bank", caseTitle: "Placeholder case story about closing exposed services before an audit.", statOne: "68%", statTwo: "41%" }, { customer: "Helix Health", caseTitle: "Placeholder case story about mapping shadow assets across clinics.", statOne: "52%", statTwo: "37%" }, { customer: "Orbital Retail", caseTitle: "Placeholder case story about securing a fast-growing storefront.", statOne: "74%", statTwo: "29%" }], linkLabel = "Read all stories" }: EthiackImpactProps) {
  const [active, setActive] = useState(0);
  const current = cases[active] ?? cases[0];
  return (
    <section className="font-ethiack bg-[#041613] px-6 py-20 text-[#FFFFFF] md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-[#63F28A]">{"// customers"}</p>
        <h2 className="font-ethiack-pixel mt-6 text-5xl leading-tight">{title}</h2>
        <div className="mt-14 grid gap-8 lg:grid-cols-[220px_1fr_260px]">
          <div className="flex gap-3 overflow-x-auto lg:flex-col">
            {cases.map((c, i) => (
              <button key={c.customer} onClick={() => setActive(i)} className={`whitespace-nowrap rounded-[16px] border px-5 py-4 text-left font-semibold transition ${i === active ? "border-[#63F28A] text-[#63F28A]" : "border-[#FFFFFF]/15 text-[#FFFFFF]/60 hover:text-[#FFFFFF]"}`}>{c.customer}</button>
            ))}
          </div>
          <article className="overflow-hidden rounded-[24px] bg-[#07110F]">
            <div className="h-52 bg-gradient-to-br from-[#63F28A] via-[#0B3D2A] to-[#6C5CE7] p-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#FFFFFF]/80">case study</span>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-semibold leading-snug">{current.caseTitle}</h3>
              <a href="#" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#63F28A] px-6 py-3 font-semibold text-[#041613]">Read more<ArrowRight className="h-4 w-4" /></a>
            </div>
          </article>
          <div className="grid gap-5">
            {[current.statOne, current.statTwo].map((stat, i) => (
              <div key={i} className={`rounded-[20px] p-7 ${i === 0 ? "bg-[#CFF7D8] text-[#041613]" : "border border-[#FFFFFF]/15 bg-[#07110F]"}`}>
                <p className="font-ethiack-pixel text-6xl leading-none">{stat}</p>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.25em] opacity-70">{i === 0 ? "less exposure" : "faster remediation"}</p>
              </div>
            ))}
          </div>
        </div>
        <a href="#" className="mt-10 inline-flex items-center gap-2 font-semibold text-[#CFF7D8] hover:text-[#63F28A]">{linkLabel}<ArrowRight className="h-4 w-4" /></a>
      </div>
    </section>
  );
}
