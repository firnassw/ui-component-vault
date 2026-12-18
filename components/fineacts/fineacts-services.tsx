// Fine Acts — Services: rebuild bersih dari pengukuran layout, nilai adalah aproksimasi terukur, teks placeholder.
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export type FineActsServicesProps = { heading?: string; services?: string[]; viewAllLabel?: string };

const gradients = ["linear-gradient(135deg,#FFB7F5,#FFFF4F)", "linear-gradient(135deg,#A9DEF7,#FFB7F5)", "linear-gradient(135deg,#FFFF4F,#A9DEF7)", "linear-gradient(135deg,#D98BD8,#FFB7F5)", "linear-gradient(135deg,#050505,#AFAFAF)", "linear-gradient(135deg,#A9DEF7,#FFFFFF)", "linear-gradient(135deg,#FFB7F5,#D98BD8)"];

export default function FineActsServices({ heading = "We", services = ["build bold brands", "design digital products", "tell memorable stories", "launch campaigns", "shape visual identities", "create content systems", "help teams grow"], viewAllLabel = "View our services" }: FineActsServicesProps) {
  const [active, setActive] = useState(0);
  return (
    <section className="font-fineacts bg-[#FFFFFF] px-6 py-16 text-[#050505]">
      <div className="grid gap-10 md:grid-cols-[320px_1fr]">
        <div><h2 className="text-6xl font-medium">{heading}</h2><div className="mt-8 h-[190px] w-[300px] max-w-full rounded-sm" style={{ background: gradients[active % gradients.length] }} /></div>
        <ul className="flex flex-col gap-2">
          {services.map((s, i) => <li key={s}><button onMouseEnter={() => setActive(i)} onClick={() => setActive(i)} className="text-left text-4xl leading-tight md:text-6xl" style={{ color: active === i ? "#050505" : "#D8D8D8" }}>{s}</button></li>)}
        </ul>
      </div>
      <a href="#" className="mt-12 inline-flex items-center gap-2 text-sm uppercase">{viewAllLabel}<ArrowUpRight size={18} /></a>
    </section>
  );
}
