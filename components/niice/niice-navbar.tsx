import { useState } from "react";
import { Menu, X } from "lucide-react";
interface NiiceNavbarProps { brand?: string; cta?: string; }
const SPECS=["Brand","Change","Content","Marketing","Tech"];
const COLORS=["#F09490","#DCC58C","#E6D3FE","#B8C4A6","#C4CBDE"];
export default function NiiceNavbar({brand="niice",cta="Contact"}:NiiceNavbarProps){
 const [open,setOpen]=useState(false);
 return <header style={{fontFamily:"'Suisse Intl','Helvetica Neue',Arial,sans-serif"}} className="relative bg-[#353027] px-5 py-5 text-[#FCF9F5] sm:px-10">
  <div className="mx-auto grid max-w-[1440px] grid-cols-2 items-start md:grid-cols-12">
   <a href="#" className="text-[26px] font-medium leading-none tracking-[-0.04em] md:col-span-4">{brand}<sup className="text-[11px]">®</sup></a>
   <nav className="hidden text-[14px] leading-[1.35] md:col-span-5 md:block">{SPECS.map(s=><a key={s} href="#" className="block hover:text-[#F09490]">{s}</a>)}</nav>
   <div className="flex items-start justify-end gap-8 md:col-span-3">
    <a href="#" className="text-[14px]">{cta}</a>
    <button aria-label="Menu" onClick={()=>setOpen(!open)} className="grid h-10 w-10 place-items-center bg-[#413C32]">{open?<X size={18}/>:<Menu size={18}/>}</button>
   </div>
  </div>
  {open&&<nav className="mx-auto mt-8 max-w-[1440px] border-t border-[#4D473D] pt-6">
   {SPECS.map((s,i)=><a key={s} href="#" className="flex items-center gap-4 py-2 text-[36px] font-medium leading-none tracking-[-0.03em]"><span className="h-4 w-4" style={{background:COLORS[i]}}/>{s}</a>)}
  </nav>}
 </header>;
}
