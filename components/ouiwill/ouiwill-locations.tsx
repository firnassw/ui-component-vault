import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
interface OuiWillLocationsProps { heading?: string; }
const CITIES=[
 {city:"San Diego",addr:"4375 30th St, San Diego, CA 92104, USA",time:"09:41 PST"},
 {city:"Paris",addr:"5 Parv. Alan Turing, 75013 Paris, France",time:"18:41 CET"},
];
export default function OuiWillLocations({heading="Locations"}:OuiWillLocationsProps){
 const [active,setActive]=useState(0);
 return <section style={{fontFamily:"'Neue Montreal','Helvetica Neue',Arial,sans-serif"}} className="bg-[#060606] px-5 py-20 text-[#ECECEC] sm:px-10 sm:py-28">
  <div className="mx-auto max-w-[1440px]">
   <h2 className="text-[clamp(36px,5vw,68px)] font-medium leading-none tracking-[-0.035em]">{heading}</h2>
   <div className="mt-12 grid gap-px bg-[#6B6C68] md:grid-cols-2">
    {CITIES.map((c,i)=><article key={c.city} onMouseEnter={()=>setActive(i)} className={`p-8 sm:p-12 ${active===i?"bg-[#ECECEC] text-[#060606]":"bg-[#060606] text-[#ECECEC]"}`}>
     <div className="flex items-start justify-between"><MapPin size={22}/><span style={{fontFamily:"'PP Neue Montreal Mono',ui-monospace,monospace"}} className="text-[11px] uppercase tracking-[0.18em] opacity-60">{c.time}</span></div>
     <h3 className="mt-20 text-[clamp(40px,5vw,72px)] font-medium leading-none tracking-[-0.04em]">{c.city}</h3>
     <p className="mt-5 max-w-[340px] text-[16px] leading-[1.5] opacity-70">{c.addr}</p>
     <a href="#" className="mt-8 flex items-center gap-1 text-[14px] font-medium">Visit studio <ArrowUpRight size={15}/></a>
    </article>)}
   </div>
  </div>
 </section>;
}
