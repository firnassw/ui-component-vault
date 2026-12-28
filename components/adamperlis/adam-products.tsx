import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
interface AdamProductsProps { heading?: string; cta?: string; }
const SANS="'Inter Variable',Inter,system-ui,sans-serif";
const MONO="'Geist Mono Variable','Geist Mono',ui-monospace,monospace";
const PRODUCTS=[
 ["Walkie","Live","iOS","A push-to-talk app for small teams who would rather speak than type."],
 ["Gaia Baby Tracker","Live","iOS + Android","Calm tracking for feeds, sleep and growth in the first year."],
 ["B150","Building","Web","A focused dashboard that turns one number into a daily habit."],
 ["OpenATS","Beta","Web","Open applicant tracking for tiny hiring teams."],
 ["Transistor","Live","macOS","A pocket radio for focused work sessions."],
 ["Camcorder","Beta","iOS","Shoot video that feels like a family tape from 1994."],
 ["Clicker","Building","Web","One-button polls for talks, classes and workshops."],
 ["Titan","Building","Web","Strength training plans that adapt to your week."],
 ["Zine","Live","Web","Publish a small magazine from your phone in an afternoon."],
 ["Open Tributary","Beta","Web","Open tools for following money through public budgets."]];
const TINTS=["#F2E6FC","#F2E97C","#F5F5F2","#EFEFEB"];
export default function AdamProducts({heading="Launched & building",cta="Let's talk"}:AdamProductsProps){
 const [index,setIndex]=useState(0);
 const [name,status,platform,desc]=PRODUCTS[index];
 const move=(d:number)=>setIndex((index+d+PRODUCTS.length)%PRODUCTS.length);
 return <section style={{fontFamily:SANS}} className="bg-[#FFFFFF] px-[clamp(24px,4vw,56px)] py-[clamp(72px,11vh,128px)] text-[#161615]">
  <div className="mx-auto max-w-[1408px]">
   <div className="flex items-end justify-between gap-6 border-t border-[#EBEBE7] pt-6">
    <p style={{fontFamily:MONO}} className="text-[12px] uppercase tracking-[0.16em] text-[#8A8A85]">01 / {heading}</p>
    <div className="flex gap-2">
     <button aria-label="Previous product" onClick={()=>move(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-[#EBEBE7] transition hover:bg-[#F5F5F2]"><ArrowLeft size={17}/></button>
     <button aria-label="Next product" onClick={()=>move(1)} className="grid h-11 w-11 place-items-center rounded-full border border-[#EBEBE7] transition hover:bg-[#F5F5F2]"><ArrowRight size={17}/></button>
    </div>
   </div>
   <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
    <div>
     <div className="flex flex-wrap items-center gap-2">
      <span className="rounded-full bg-[#F2E97C] px-3 py-1 text-[12px] font-medium">{status}</span>
      <span style={{fontFamily:MONO}} className="rounded-full bg-[#EFEFEB] px-3 py-1 text-[12px]">{platform}</span>
      <span style={{fontFamily:MONO}} className="text-[12px] text-[#8A8A85]">{String(index+1).padStart(2,"0")} / 10</span>
     </div>
     <h2 className="mt-6 text-[clamp(48px,6vw,84px)] font-medium leading-[0.98] tracking-[-0.04em]">{name}</h2>
     <p className="mt-5 max-w-[42ch] text-[15px] leading-[1.65] text-[#8A8A85]">{desc}</p>
     <a href="#" className="mt-7 inline-flex items-center gap-2 text-[14px] font-medium underline decoration-[#C6C6C0] underline-offset-4 hover:decoration-[#161615]">Visit product<ArrowUpRight size={15}/></a>
    </div>
    <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[32px] transition-colors duration-500" style={{background:TINTS[index%4]}}>
     <span aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#FFFFFF]/70 blur-2xl"/>
     <span className="relative text-[clamp(120px,16vw,220px)] font-medium leading-none tracking-[-0.05em] text-[#161615]/90">{name.charAt(0)}</span>
     <span style={{fontFamily:MONO}} className="absolute bottom-6 left-6 rounded-full bg-[#FFFFFF] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em]">{name} — {status}</span>
    </div>
   </div>
   <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-5">
    {PRODUCTS.map(([n,s],i)=><button key={n} onClick={()=>setIndex(i)} className={`flex items-baseline justify-between gap-3 border-t px-1 py-3.5 text-left transition ${i===index?"border-[#161615] text-[#161615]":"border-[#EBEBE7] text-[#8A8A85] hover:text-[#161615]"}`}>
     <span className="text-[15px] font-medium">{n}</span><span style={{fontFamily:MONO}} className="text-[11px]">{s}</span>
    </button>)}
   </div>
   <p className="mt-12 max-w-[52ch] text-[15px] leading-[1.65] text-[#8A8A85]">Ten small products, each built to solve one problem well. Have an idea that deserves the same focus? <a href="#" className="inline-flex items-center gap-1 font-medium text-[#161615] underline decoration-[#C6C6C0] underline-offset-4">{cta}<ArrowRight size={15}/></a></p>
  </div>
 </section>;
}
