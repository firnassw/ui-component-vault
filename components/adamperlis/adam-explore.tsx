import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
interface AdamExploreProps { heading?: string; }
const SANS="'Inter Variable',Inter,system-ui,sans-serif";
const MONO="'Geist Mono Variable','Geist Mono',ui-monospace,monospace";
const CARDS=[
 ["Work","Selected projects",["Client work","Launched apps","Case notes"],"#F5F5F2"],
 ["Resources","Tools & templates",["Starter kits","Design checklists","Reading list"],"#F2E6FC"],
 ["Services","Ways to work together",["Product design","App builds","Advisory"],"#F2E97C"],
 ["About","The short story",["15 years in design","Talks & writing","Contact"],"#EFEFEB"]];
export default function AdamExplore({heading="Explore"}:AdamExploreProps){
 const [active,setActive]=useState(0);
 return <section style={{fontFamily:SANS}} className="bg-[#FFFFFF] px-[clamp(24px,4vw,56px)] py-[clamp(72px,11vh,128px)] text-[#161615]">
  <div className="mx-auto max-w-[1408px]">
   <p style={{fontFamily:MONO}} className="border-t border-[#EBEBE7] pt-6 text-[12px] uppercase tracking-[0.16em] text-[#8A8A85]">03 / {heading}</p>
   <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    {CARDS.map(([title,meta,items,tint],i)=><a key={title as string} href="#" onMouseEnter={()=>setActive(i)} className="group flex min-h-[320px] flex-col rounded-[28px] border border-[#EBEBE7] p-7 transition duration-300" style={{background:active===i?tint as string:"#FFFFFF"}}>
     <span className="flex items-start justify-between gap-4">
      <span className="text-[32px] font-medium leading-none tracking-[-0.03em]">{title}</span>
      <ArrowUpRight size={20} className={`shrink-0 transition ${active===i?"text-[#9B4BDB]":"text-[#C6C6C0]"}`}/>
     </span>
     <span style={{fontFamily:MONO}} className="mt-3 block text-[11px] uppercase tracking-[0.12em] text-[#8A8A85]">{meta}</span>
     <span className="mt-auto block space-y-2.5 pt-14">
      {(items as string[]).map(item=><span key={item} className="flex items-center gap-2.5 text-[15px]"><span className="h-1.5 w-1.5 rounded-full bg-[#161615]"/>{item}</span>)}
     </span>
    </a>)}
   </div>
  </div>
 </section>;
}
