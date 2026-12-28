import { useState } from "react";
import { Quote } from "lucide-react";
interface AdamTestimonialsProps { heading?: string; }
const SANS="'Inter Variable',Inter,system-ui,sans-serif";
const MONO="'Geist Mono Variable','Geist Mono',ui-monospace,monospace";
const QUOTES=[
 ["Adam turns a fuzzy idea into a product people can actually use — fast, calm, and without drama.","Founder","Consumer app"],
 ["The rare designer who asks about the business first, then makes the interface feel effortless.","Head of Product","Fintech platform"],
 ["He shipped in weeks what our roadmap had scheduled for quarters, and the team learned how he did it.","Engineering Lead","Health startup"]];
export default function AdamTestimonials({heading="What people say"}:AdamTestimonialsProps){
 const [active,setActive]=useState(0);
 return <section style={{fontFamily:SANS}} className="bg-[#FFFFFF] px-[clamp(24px,4vw,56px)] py-[clamp(72px,11vh,128px)] text-[#161615]">
  <div className="mx-auto max-w-[1408px]">
   <p style={{fontFamily:MONO}} className="border-t border-[#EBEBE7] pt-6 text-[12px] uppercase tracking-[0.16em] text-[#8A8A85]">02 / {heading}</p>
   <div className="mt-12 grid gap-4 md:grid-cols-3">
    {QUOTES.map(([quote,role,org],i)=><button key={role} onClick={()=>setActive(i)} aria-pressed={active===i} className={`flex min-h-[320px] flex-col rounded-[28px] p-8 text-left transition duration-300 ${active===i?"bg-[#F2E6FC]":"bg-[#F5F5F2] hover:bg-[#EFEFEB]"}`}>
     <Quote size={22} className="text-[#9B4BDB]"/>
     <span className="mt-6 block text-[20px] font-medium leading-[1.35] tracking-[-0.02em]">“{quote}”</span>
     <span className="mt-auto block pt-10">
      <span className="block text-[14px] font-medium">{role}</span>
      <span style={{fontFamily:MONO}} className="mt-1 block text-[11px] uppercase tracking-[0.12em] text-[#8A8A85]">{org}</span>
     </span>
    </button>)}
   </div>
   <p style={{fontFamily:MONO}} className="mt-6 text-[11px] text-[#8A8A85]">0{active+1} / 03 — tap a card</p>
  </div>
 </section>;
}
