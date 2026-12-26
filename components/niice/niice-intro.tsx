import { useState } from "react";
import { ArrowUpRight, Coffee } from "lucide-react";
interface NiiceIntroProps { statement?: string; body?: string; }
export default function NiiceIntro({statement="Niice is a Specialty Agency, inspired by specialty coffee",body="Our specialists in brand, tech, marketing, content and change make sure every link in the chain is top quality — with a specialty-label worthy result for your business."}:NiiceIntroProps){
 const [hover,setHover]=useState(false);
 return <section style={{fontFamily:"'Suisse Intl','Helvetica Neue',Arial,sans-serif"}} className="bg-[#FCF9F5] px-5 py-20 text-[#353027] sm:px-10 sm:py-28">
  <div className="mx-auto grid max-w-[1440px] gap-12 md:grid-cols-12">
   <p style={{fontFamily:"'Suisse Intl Mono',ui-monospace,monospace"}} className="flex items-start gap-2 text-[11px] uppercase tracking-[0.18em] text-[#6C665B] md:col-span-3"><Coffee size={15}/> [ Specialty Agency ]</p>
   <div className="md:col-span-9">
    <h2 className="max-w-[920px] text-[clamp(34px,4.8vw,66px)] font-medium leading-[1.05] tracking-[-0.035em]">{statement}</h2>
    <div className="mt-12 grid gap-8 border-t border-[#E8E5E0] pt-8 sm:grid-cols-3">
     <p className="text-[18px] leading-[1.55] text-[#6C665B] sm:col-span-2">{body}</p>
     <a href="#" onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} className="flex items-start justify-between text-[15px] font-medium">How we evolve <ArrowUpRight size={18} className={hover?"translate-x-1 -translate-y-1 transition":"transition"}/></a>
    </div>
   </div>
  </div>
 </section>;
}
