import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
interface AdamManifestoProps { title?: string; linkLabel?: string; }
const SANS="'Inter Variable',Inter,system-ui,sans-serif";
const MONO="'Geist Mono Variable','Geist Mono',ui-monospace,monospace";
export default function AdamManifesto({title="You don't have to buy your software anymore.",linkLabel="Why I stopped buying software / The era of personal software"}:AdamManifestoProps){
 const [open,setOpen]=useState(false);
 return <section style={{fontFamily:SANS}} className="grid min-h-[100svh] place-items-center bg-[#F5F5F2] px-[clamp(24px,4vw,56px)] py-[clamp(72px,11vh,128px)] text-center text-[#161615]">
  <div className="mx-auto max-w-[1408px]">
   <p style={{fontFamily:MONO}} className="mb-8 text-[12px] uppercase tracking-[0.16em] text-[#8A8A85]">A note on personal software</p>
   <h2 className="mx-auto max-w-[18ch] text-[clamp(40px,6vw,88px)] font-medium leading-[1.02] tracking-[-0.04em]">{title}</h2>
   <p className="mx-auto mt-7 max-w-[46ch] text-[15px] leading-[1.65] text-[#8A8A85]">You can build the exact tool you need — shaped around your work, not a subscription tier.</p>
   <div className="mt-10 flex flex-col items-center gap-4">
    <a href="#" className="group flex max-w-full items-center gap-2 rounded-full border border-[#EBEBE7] bg-[#FFFFFF] px-6 py-3.5 text-[14px] font-medium transition hover:border-[#161615]"><span className="truncate">{linkLabel}</span><ArrowUpRight size={16} className="shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/></a>
    <button onClick={()=>setOpen(!open)} aria-expanded={open} className="flex items-center gap-2 text-[13px] font-medium text-[#8A8A85] transition hover:text-[#161615]"><Plus size={15} className={`transition-transform ${open?"rotate-45":""}`}/>{open?"Show less":"Read the short version"}</button>
    {open&&<p className="max-w-[56ch] rounded-[24px] bg-[#FFFFFF] p-6 text-left text-[15px] leading-[1.65] text-[#161615]">Off-the-shelf tools charge rent for features you never touch. A small app built for one job — yours — is faster to learn, cheaper to keep, and free to change the moment your work does.</p>}
   </div>
  </div>
 </section>;
}
