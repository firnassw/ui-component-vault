// Fine Acts — Work: rebuild bersih dari pengukuran layout, nilai adalah aproksimasi terukur, teks placeholder.
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export type FineActsWorkProps = { heading?: string; label?: string; projects?: string[]; viewAllLabel?: string };

const gradients = ["linear-gradient(135deg,#FFB7F5,#D98BD8)", "linear-gradient(135deg,#FFFF4F,#FFB7F5)", "linear-gradient(135deg,#A9DEF7,#D98BD8)", "linear-gradient(135deg,#FFFFFF,#AFAFAF)", "linear-gradient(135deg,#A9DEF7,#FFFF4F)", "linear-gradient(135deg,#D98BD8,#050505)", "linear-gradient(135deg,#FFB7F5,#A9DEF7)"];

export default function FineActsWork({ heading = "WORK", label = "Selected projects", projects = ["Project Alpha", "Project Beta", "Project Gamma", "Project Delta", "Project Epsilon", "Project Zeta", "Project Eta"], viewAllLabel = "View all projects" }: FineActsWorkProps) {
  const [active, setActive] = useState(0);
  return (
    <section className="font-fineacts bg-[#050505] px-6 py-16 text-[#FFFFFF]">
      <div className="flex items-start justify-between"><p className="text-sm uppercase text-[#AFAFAF]">{label}</p><h2 className="text-[80px] font-bold leading-none md:text-[150px]">{heading}</h2></div>
      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <ul className="flex flex-col gap-3">
          {projects.map((p, i) => <li key={p}><button onMouseEnter={() => setActive(i)} onClick={() => setActive(i)} className={`text-left text-4xl leading-tight md:text-5xl ${active === i ? "text-[#FFFFFF]" : "text-[#AFAFAF]"}`}>{p}</button></li>)}
        </ul>
        <div className="flex h-[65vh] items-end rounded-sm p-6" style={{ background: gradients[active % gradients.length] }}><span className="bg-[#050505] px-3 py-1 text-sm text-[#FFFFFF]">{projects[active]}</span></div>
      </div>
      <a href="#" className="mt-10 inline-flex items-center gap-2 text-sm uppercase hover:text-[#FFB7F5]">{viewAllLabel}<ArrowUpRight size={18} /></a>
    </section>
  );
}
