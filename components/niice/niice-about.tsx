import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
interface NiiceAboutProps { heading?: string; }
const STATS=[["9,4","Years experience per specialist"],["37+","Specialists"],["287+","Companies set in motion"],["8,3","Client score"]];
export default function NiiceAbout({heading="The Specialty Agency in the east for companies that want to move forward and dare to change."}:NiiceAboutProps){
 const [hover,setHover]=useState(-1);
 return <section style={{fontFamily:"'Suisse Intl','Helvetica Neue',Arial,sans-serif"}} className="bg-[#353027] px-5 py-20 text-[#FCF9F5] sm:px-10 sm:py-28">
  <div className="mx-auto max-w-[1440px]">
   <div className="grid gap-10 md:grid-cols-12">
    <h2 className="max-w-[860px] text-[clamp(32px,4.6vw,62px)] font-medium leading-[1.05] tracking-[-0.035em] md:col-span-9">{heading}</h2>
    <a href="#" className="flex items-start justify-between text-[15px] font-medium md:col-span-3">More about us <ArrowUpRight size={18}/></a>
   </div>
   <div className="mt-16 grid grid-cols-2 gap-px bg-[#4D473D] lg:grid-cols-4">
    {STATS.map(([n,l],i)=><div key={l} onMouseEnter={()=>setHover(i)} className={`p-7 sm:p-9 ${hover===i?"bg-[#FCF9F5] text-[#353027]":"bg-[#353027]"}`}>
     <p className="text-[clamp(44px,6vw,84px)] font-medium leading-none tracking-[-0.04em]">{n}</p>
     <p style={{fontFamily:"'Suisse Intl Mono',ui-monospace,monospace"}} className="mt-4 text-[11px] uppercase tracking-[0.16em] opacity-60">{l}</p>
    </div>)}
   </div>
  </div>
 </section>;
}
