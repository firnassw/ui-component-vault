import { useState } from "react";
import { ArrowRight } from "lucide-react";
interface NiiceCtaProps { title?: string; body?: string; }
export default function NiiceCta({title="Dare to evolve",body="Do you dare to choose change and shift up a gear today? Let us get acquainted."}:NiiceCtaProps){
 const [hover,setHover]=useState(false);
 return <section style={{fontFamily:"'Suisse Intl','Helvetica Neue',Arial,sans-serif"}} className="relative overflow-hidden bg-[#F09490] px-5 py-24 text-[#353027] sm:px-10 sm:py-32">
  {[0,1,2,3,4,5,6,7,8,9].map(j=><span key={j} aria-hidden className="absolute bg-[#FCF9F5]" style={{left:`${j*11}%`,bottom:(j%4)*30,width:38,height:38,opacity:0.85}}/>)}
  <div className="relative mx-auto grid max-w-[1440px] gap-10 md:grid-cols-12">
   <div className="md:col-span-9 md:col-start-4">
    <h2 className="text-[clamp(56px,9vw,132px)] font-medium leading-[0.95] tracking-[-0.045em]">{title}</h2>
    <p className="mt-8 max-w-[560px] text-[clamp(20px,2.6vw,30px)] leading-[1.25] tracking-[-0.02em]">{body}</p>
    <a href="#" onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} className="mt-12 inline-flex items-center gap-3 bg-[#353027] px-7 py-4 text-[16px] font-medium text-[#FCF9F5]">
     Talk to a specialist <ArrowRight size={18} className={hover?"translate-x-1 transition":"transition"}/>
    </a>
   </div>
  </div>
 </section>;
}
