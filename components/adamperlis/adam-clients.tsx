import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
interface AdamClientsProps { heading?: string; role?: string; }
const SANS="'Inter Variable',Inter,system-ui,sans-serif";
const MONO="'Geist Mono Variable','Geist Mono',ui-monospace,monospace";
const CLIENTS=["Google","Verizon","Time Inc.","Microsoft","Amazon","Airbnb","LG","Working Not Working","Wish","Chief"];
export default function AdamClients({heading="Select client work",role="UX Director at BASIC/DEPT®, 2021"}:AdamClientsProps){
 const [active,setActive]=useState(0);
 return <section style={{fontFamily:SANS}} className="bg-[#FFFFFF] px-[clamp(24px,4vw,56px)] py-[clamp(72px,11vh,128px)] text-[#161615]">
  <div className="mx-auto max-w-[1408px]">
   <div className="flex flex-wrap items-end justify-between gap-4">
    <h2 className="text-[clamp(36px,4.5vw,60px)] font-medium leading-none tracking-[-0.04em]">{heading}</h2>
    <p style={{fontFamily:MONO}} className="rounded-full bg-[#EFEFEB] px-3 py-1.5 text-[11px] uppercase tracking-[0.12em] text-[#8A8A85]">{role}</p>
   </div>
   <div className="mt-12">
    {CLIENTS.map((c,i)=><a key={c} href="#" onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)} className={`group flex items-center gap-5 border-t border-[#EBEBE7] px-2 py-4 transition sm:gap-8 ${i===CLIENTS.length-1?"border-b":""} ${active===i?"bg-[#F5F5F2]":""}`}>
     <span style={{fontFamily:MONO}} className="w-8 shrink-0 text-[11px] text-[#8A8A85]">{String(i+1).padStart(2,"0")}</span>
     <span className={`text-[clamp(30px,4.5vw,56px)] font-medium leading-none tracking-[-0.04em] transition-transform duration-300 ${active===i?"translate-x-2":"text-[#161615]/85"}`}>{c}</span>
     <span style={{fontFamily:MONO}} className={`ml-auto hidden text-[11px] uppercase tracking-[0.14em] text-[#8A8A85] transition-opacity sm:block ${active===i?"opacity-100":"opacity-0"}`}>Select work</span>
     <ArrowUpRight size={22} className={`shrink-0 transition ${active===i?"text-[#9B4BDB] opacity-100":"opacity-0"}`}/>
    </a>)}
   </div>
  </div>
 </section>;
}
