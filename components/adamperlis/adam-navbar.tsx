import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
interface AdamNavbarProps { brand?: string; menuLabel?: string; }
const LINKS=["Home","Work","Products","Resources","Services","About","Podcast","Contact"];
const SOCIAL=["LinkedIn","X","GitHub","Podcast","YouTube"];
const SANS="'Inter Variable',Inter,system-ui,sans-serif";
const MONO="'Geist Mono Variable','Geist Mono',ui-monospace,monospace";
export default function AdamNavbar({brand="Adam Perlis",menuLabel="Menu"}:AdamNavbarProps){
 const [open,setOpen]=useState(false);
 const [active,setActive]=useState(0);
 return <header style={{fontFamily:SANS}} className="relative z-50 bg-[#FFFFFF] px-[clamp(24px,4vw,56px)] pb-2 pt-6 text-[#161615]">
  <div className="mx-auto flex w-fit max-w-full items-center gap-3 rounded-full border border-[#EBEBE7] bg-[#FFFFFF]/85 py-2 pl-2 pr-2 shadow-[0_12px_40px_rgba(22,22,21,0.08)] backdrop-blur-xl sm:gap-4 sm:pr-3">
   <a href="#" className="flex items-center gap-3">
    <span className="grid h-9 w-9 place-items-center rounded-full bg-[#161615] text-[15px] font-semibold text-[#FFFFFF]">A</span>
    <span className="whitespace-nowrap text-[15px] font-medium tracking-[-0.01em]">{brand}</span>
   </a>
   <span aria-hidden className="h-5 w-px bg-[#EBEBE7]"/>
   <button onClick={()=>setOpen(!open)} aria-expanded={open} className="flex items-center gap-2 rounded-full bg-[#EFEFEB] px-4 py-2 text-[13px] font-medium transition hover:bg-[#F5F5F2]">
    {open?<X size={16}/>:<Menu size={16}/>}{open?"Close":menuLabel}
   </button>
  </div>
  {open&&<nav className="absolute left-1/2 top-[calc(100%+12px)] w-[min(92vw,560px)] -translate-x-1/2 rounded-[28px] border border-[#EBEBE7] bg-[#FFFFFF] p-3 shadow-[0_32px_80px_rgba(22,22,21,0.14)]">
   {LINKS.map((l,i)=><a key={l} href="#" onMouseEnter={()=>setActive(i)} className={`flex items-baseline gap-4 rounded-[20px] px-4 py-2.5 transition ${active===i?"bg-[#F5F5F2]":""}`}>
    <span style={{fontFamily:MONO}} className="text-[11px] text-[#8A8A85]">0{i+1}</span>
    <span className="text-[30px] font-medium leading-none tracking-[-0.03em] sm:text-[36px]">{l}</span>
    {active===i&&<ArrowUpRight size={20} className="ml-auto self-center text-[#8A8A85]"/>}
   </a>)}
   <div className="mt-3 flex flex-wrap gap-2 border-t border-[#EBEBE7] px-4 pb-2 pt-4">
    {SOCIAL.map(s=><a key={s} href="#" className="flex items-center gap-1 rounded-full bg-[#EFEFEB] px-3 py-1.5 text-[12px] font-medium hover:bg-[#F2E97C]">{s}<ArrowUpRight size={12}/></a>)}
   </div>
  </nav>}
 </header>;
}
