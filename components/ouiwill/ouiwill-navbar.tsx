import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
interface OuiWillNavbarProps { brand?: string; cta?: string; }
const LINKS=["Home","Work","About","Careers"];
export default function OuiWillNavbar({brand="oui will",cta="Start Something"}:OuiWillNavbarProps){
 const [open,setOpen]=useState(false);
 return <header style={{fontFamily:"'Neue Montreal','Helvetica Neue',Arial,sans-serif"}} className="relative bg-[#060606] px-5 py-5 text-[#ECECEC] sm:px-10">
  <div className="mx-auto grid max-w-[1440px] grid-cols-2 items-center md:grid-cols-3">
   <a href="#" className="text-[19px] font-medium tracking-[-0.02em]">{brand}</a>
   <nav className="hidden justify-center gap-7 text-[14px] text-[#D9D9D9] md:flex">{LINKS.map(l=><a key={l} href="#" className="hover:text-[#FFFFFF]">{l}</a>)}</nav>
   <div className="flex items-center justify-end gap-5">
    <a href="#" className="hidden items-center gap-1 text-[14px] sm:flex">{cta} <ArrowUpRight size={15}/></a>
    <button aria-label="Menu" onClick={()=>setOpen(!open)} className="md:hidden">{open?<X size={20}/>:<Menu size={20}/>}</button>
   </div>
  </div>
  {open&&<nav className="mx-auto mt-6 grid max-w-[1440px] gap-1 border-t border-[#6B6C68] pt-5 md:hidden">{LINKS.map(l=><a key={l} href="#" className="py-2 text-[34px] leading-none tracking-[-0.03em]">{l}</a>)}
   <a href="#" className="mt-4 flex items-center gap-2 text-[14px] text-[#878787]">{cta} <ArrowUpRight size={15}/></a></nav>}
 </header>;
}
