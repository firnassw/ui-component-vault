// Fine Acts — Partners: rebuild bersih dari pengukuran layout, nilai adalah aproksimasi terukur, teks placeholder.
import { ArrowUpRight } from "lucide-react";

export type FineActsPartnersProps = { label?: string; heading?: string; partners?: string[]; viewAllLabel?: string };

export default function FineActsPartners({ label = "Trusted by", heading = "Partners", partners = ["Northwind", "Acme Studio", "Bluepeak", "Kite Labs", "Mono Goods", "Atlas Co", "Fernway", "Orbitly"], viewAllLabel = "View all partners" }: FineActsPartnersProps) {
  return (
    <section className="font-fineacts overflow-hidden bg-[#050505] px-6 pt-16 text-[#FFFFFF]">
      <div className="flex items-center justify-between"><p className="text-sm uppercase text-[#AFAFAF]">{label}</p><a href="#" className="inline-flex items-center gap-2 text-sm uppercase">{viewAllLabel}<ArrowUpRight size={16} /></a></div>
      <h2 className="-mb-6 whitespace-nowrap text-[100px] font-bold leading-none text-[#AFAFAF] md:-mb-16 md:text-[380px]">{heading}</h2>
      <div className="relative grid grid-cols-2 bg-[#050505] md:grid-cols-4">
        {partners.map((p) => <div key={p} className="flex h-44 items-center justify-center border-l border-white/15 px-4 text-center text-xl font-semibold text-white/60 md:h-52">{p}</div>)}
      </div>
    </section>
  );
}
