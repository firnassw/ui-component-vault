import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
interface OuiWillIntroProps { statement?: string; note?: string; }
export default function OuiWillIntro({statement="We partner with founding teams for big moments — Series A launches, rebrands, market repositioning, when clarity and speed determine everything.",note="Since 2013, we have garnered over 80 awards, building and launching brands from the ground up."}:OuiWillIntroProps){
 const [hover,setHover]=useState(false);
 return <section style={{fontFamily:"'Neue Montreal','Helvetica Neue',Arial,sans-serif"}} className="bg-[#ECECEC] px-5 py-20 text-[#060606] sm:px-10 sm:py-28">
  <div className="mx-auto grid max-w-[1440px] gap-12 md:grid-cols-12">
   <p style={{fontFamily:"'PP Neue Montreal Mono',ui-monospace,monospace"}} className="text-[11px] uppercase tracking-[0.2em] text-[#878787] md:col-span-3">About — 01</p>
   <div className="md:col-span-9">
    <h2 className="max-w-[980px] text-[clamp(32px,4.4vw,60px)] font-medium leading-[1.08] tracking-[-0.03em]">{statement}</h2>
    <div className="mt-14 grid gap-8 border-t border-[#060606] pt-8 sm:grid-cols-3">
     <p className="text-[17px] leading-[1.5] text-[#6B6C68] sm:col-span-2">{note}</p>
     <a href="#" onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} className="flex items-start justify-between text-[15px] font-medium">More about the studio <ArrowUpRight size={18} className={hover?"translate-x-1 -translate-y-1 transition":"transition"}/></a>
    </div>
    <div className="mt-14 grid grid-cols-3 gap-6">
     {[["80+","Awards"],["2013","Founded"],["2","Studios"]].map(([n,l])=><div key={l}><p className="text-[clamp(40px,6vw,84px)] font-medium leading-none tracking-[-0.04em]">{n}</p><p style={{fontFamily:"'PP Neue Montreal Mono',ui-monospace,monospace"}} className="mt-3 text-[11px] uppercase tracking-[0.18em] text-[#878787]">{l}</p></div>)}
    </div>
   </div>
  </div>
 </section>;
}
