import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
interface NiiceCasesProps { heading?: string; }
const CASES=[
 {name:"HOOQD",label:"Under construction",copy:"New brand, whole organisation set up digital first, sales and marketing in full collaboration.",bg:"#F09490"},
 {name:"Groot Zevert",label:"Innovation partner",copy:"Innovation partner to stay ahead of the market in brand, tech, content and marketing.",bg:"#B8C4A6"},
];
export default function NiiceCases({heading="Beautiful companies propelled forward in a revolution by our specialists"}:NiiceCasesProps){
 const [active,setActive]=useState(0);
 return <section style={{fontFamily:"'Suisse Intl','Helvetica Neue',Arial,sans-serif"}} className="border-y border-[#E8E5E0] bg-[#FCF9F5] px-5 py-20 text-[#353027] sm:px-10 sm:py-28">
  <div className="mx-auto max-w-[1440px]">
   <div className="grid gap-8 md:grid-cols-12">
    <h2 className="max-w-[820px] text-[clamp(32px,4.6vw,62px)] font-medium leading-[1.05] tracking-[-0.035em] md:col-span-9">{heading}</h2>
    <a href="#" className="flex items-start justify-between text-[15px] font-medium md:col-span-3">See more work <ArrowUpRight size={18}/></a>
   </div>
   <div className="mt-14 grid gap-6 md:grid-cols-2">
    {CASES.map((c,i)=><article key={c.name} onMouseEnter={()=>setActive(i)} className="group">
     <div className="relative min-h-[380px] overflow-hidden rounded-lg" style={{background:c.bg}}>
      {[0,1,2,3,4,5,6,7].map(j=><span key={j} aria-hidden className="absolute bg-[#FCF9F5]" style={{left:`${j*13}%`,bottom:(j%3)*26,width:34,height:34,opacity:active===i?0.95:0.55}}/>)}
      <span style={{fontFamily:"'Suisse Intl Mono',ui-monospace,monospace"}} className="absolute left-5 top-5 text-[11px] uppercase tracking-[0.18em]">{c.label}</span>
      <span className="absolute bottom-5 left-5 text-[clamp(40px,5vw,68px)] font-medium leading-none tracking-[-0.04em]">{c.name}</span>
     </div>
     <p className="mt-5 max-w-[520px] text-[17px] leading-[1.55] text-[#6C665B]">{c.copy}</p>
     <a href="#" className="mt-4 flex items-center gap-1 text-[15px] font-medium">View case <ArrowUpRight size={16}/></a>
    </article>)}
   </div>
  </div>
 </section>;
}
