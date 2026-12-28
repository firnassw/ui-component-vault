import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
interface AdamCtaProps { title?: string; sub?: string; cta?: string; }
const SANS="'Inter Variable',Inter,system-ui,sans-serif";
const MONO="'Geist Mono Variable','Geist Mono',ui-monospace,monospace";
export default function AdamCta({title="Let's build your app.",sub="Bring the rough idea. I will help you shape it, design it, and ship a first version people can actually use.",cta="Contact"}:AdamCtaProps){
 const [hovered,setHovered]=useState(false);
 return <section style={{fontFamily:SANS}} className="bg-[#F5F5F2] px-[clamp(24px,4vw,56px)] py-[clamp(72px,11vh,128px)] text-center text-[#161615]">
  <div className="mx-auto max-w-[1408px]">
   <p style={{fontFamily:MONO}} className="inline-flex items-center gap-2 rounded-full bg-[#F2E97C] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em]"><span className="h-1.5 w-1.5 rounded-full bg-[#161615]"/>Open for select projects</p>
   <h2 className="mx-auto mt-8 max-w-[12ch] text-[clamp(56px,9vw,128px)] font-medium leading-[0.95] tracking-[-0.045em]">{title}</h2>
   <p className="mx-auto mt-7 max-w-[48ch] text-[15px] leading-[1.65] text-[#8A8A85]">{sub}</p>
   <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
    <a href="#" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} className={`flex items-center gap-2 rounded-full px-7 py-4 text-[15px] font-medium text-[#FFFFFF] transition ${hovered?"bg-[#9B4BDB]":"bg-[#161615]"}`}>{hovered?"Say hello":cta}<ArrowUpRight size={17}/></a>
    <a href="#" className="flex items-center gap-2 rounded-full border border-[#EBEBE7] bg-[#FFFFFF] px-7 py-4 text-[15px] font-medium transition hover:bg-[#EFEFEB]">See the work<ArrowRight size={17}/></a>
   </div>
  </div>
 </section>;
}
