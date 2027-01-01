import { useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
export interface AndreasMenuProps { brand?: string; cta?: string; }
const ITEMS=[
 ["Work","Case studies, each naming a call"],["About","The story and four values"],
 ["Writing","Taste notes"],["Play","Experiments and tools"]];
export default function AndreasMenu({ brand="Andreas", cta="Book a call" }: AndreasMenuProps) {
  const [active,setActive]=useState(0);
  return (
    <section className="w-full bg-[#F8F8F8] px-[16px] py-[24px] text-[#000000] md:px-[40px]" style={{fontFamily:"'Geist Variable','Inter Variable',Inter,system-ui,sans-serif"}}>
      <div className="mx-auto max-w-[1280px] rounded-[28px] bg-[#FFFFFF] p-[20px] shadow-sm md:p-[36px]">
        <div className="flex items-center justify-between">
          <span className="text-[15px] font-semibold tracking-[-0.02em]">{brand}</span>
          <div className="flex items-center gap-[8px]">
            <a href="#contact" className="hidden items-center gap-[6px] rounded-full bg-[#000000] px-[16px] py-[9px] text-[13px] font-medium text-[#FFFFFF] sm:flex">{cta}<ArrowUpRight size={14}/></a>
            <button aria-label="Close menu" className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#EFEFEF] text-[#424242]"><X size={17}/></button>
          </div>
        </div>
        <nav className="mt-[28px] flex flex-col">
          {ITEMS.map(([label,note],i)=>(
            <a key={label} href={"#"+label.toLowerCase()} onMouseEnter={()=>setActive(i)} className={"group flex items-baseline justify-between gap-[16px] py-[16px] "+(i>0?"border-t border-[#EFEFEF]":"")}>
              <span className={"text-[clamp(34px,6vw,64px)] font-medium leading-[1.05] tracking-[-0.03em] transition "+(active===i?"text-[#000000]":"text-[#CACACA]")}>{label}</span>
              <span className="hidden text-right text-[13px] text-[#646464] sm:block">{note}</span>
            </a>))}
        </nav>
        <div className="mt-[20px] flex flex-wrap items-center justify-between gap-[12px] border-t border-[#EFEFEF] pt-[18px] text-[13px] text-[#646464]">
          <span className="flex gap-[16px]">{["LinkedIn","X","GitHub","Instagram","Email"].map(s=>(<a key={s} href="#contact" className="hover:text-[#000000]">{s}</a>))}</span>
          <span>Growth-focused design engineer, Europe</span>
        </div>
      </div>
    </section>
  );
}
