import { useState } from "react";
import { ArrowUpRight, Menu, Sparkles, X } from "lucide-react";
export interface AndreasNavbarProps { brand?: string; cta?: string; }
const LINKS=["Work","About","Writing","Play"];
export default function AndreasNavbar({ brand="Andreas", cta="Book a call" }: AndreasNavbarProps) {
  const [open,setOpen]=useState(false);
  return (
    <header className="w-full bg-[#FFFFFF] px-[16px] py-[16px] text-[#000000] md:px-[40px]" style={{fontFamily:"'Geist Variable','Inter Variable',Inter,system-ui,sans-serif"}}>
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-[16px]">
        <a href="#" className="flex items-center gap-[10px] text-[15px] font-semibold tracking-[-0.02em]"><span className="flex h-[32px] w-[32px] items-center justify-center rounded-[10px] bg-[#000000] text-[#FFFFFF]"><Sparkles size={16}/></span>{brand}<span className="hidden text-[13px] font-normal text-[#646464] sm:inline">design engineer</span></a>
        <nav className="hidden items-center gap-[4px] rounded-full bg-[#F8F8F8] p-[4px] md:flex">{LINKS.map((l,i)=>(<a key={l} href={"#"+l.toLowerCase()} className={"rounded-full px-[16px] py-[8px] text-[13px] font-medium transition "+(i===0?"bg-[#FFFFFF] text-[#000000] shadow-sm":"text-[#646464] hover:text-[#000000]")}>{l}</a>))}</nav>
        <div className="flex items-center gap-[8px]">
          <a href="#contact" className="hidden items-center gap-[6px] rounded-full bg-[#000000] px-[18px] py-[10px] text-[13px] font-medium text-[#FFFFFF] transition hover:bg-[#333333] sm:flex">{cta}<ArrowUpRight size={14}/></a>
          <button onClick={()=>setOpen(!open)} aria-label="Toggle menu" className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#EFEFEF] text-[#424242] md:hidden">{open?<X size={18}/>:<Menu size={18}/>}</button>
        </div>
      </div>
      {open&&(<nav className="mx-auto mt-[12px] flex max-w-[1280px] flex-col gap-[2px] rounded-[20px] bg-[#F8F8F8] p-[8px] md:hidden">{LINKS.map(l=>(<a key={l} href={"#"+l.toLowerCase()} className="rounded-[14px] px-[16px] py-[12px] text-[15px] font-medium hover:bg-[#FFFFFF]">{l}</a>))}<a href="#contact" className="mt-[4px] rounded-[14px] bg-[#000000] px-[16px] py-[12px] text-[15px] font-medium text-[#FFFFFF]">{cta}</a></nav>)}
    </header>
  );
}
