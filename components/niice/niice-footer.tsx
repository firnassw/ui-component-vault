import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
interface NiiceFooterProps { brand?: string; email?: string; }
const SPECS=["Brand","Change","Content","Marketing","Tech"];
const COLORS=["#F09490","#DCC58C","#E6D3FE","#B8C4A6","#C4CBDE"];
export default function NiiceFooter({brand="niice",email="info@agency.example"}:NiiceFooterProps){
 const [active,setActive]=useState(0);
 return <footer style={{fontFamily:"'Suisse Intl','Helvetica Neue',Arial,sans-serif"}} className="bg-[#353027] px-5 pb-8 pt-16 text-[#FCF9F5] sm:px-10 sm:pt-20">
  <div className="mx-auto max-w-[1440px]">
   <div className="grid gap-12 md:grid-cols-12">
    <div className="md:col-span-4">
     <p style={{fontFamily:"'Suisse Intl Mono',ui-monospace,monospace"}} className="text-[11px] uppercase tracking-[0.18em] text-[#989084]">[ Address ]</p>
     <p className="mt-4 text-[18px] leading-[1.5]">Retranchement 4<br/>7141 JV Groenlo</p>
     <p style={{fontFamily:"'Suisse Intl Mono',ui-monospace,monospace"}} className="mt-8 text-[11px] uppercase tracking-[0.18em] text-[#989084]">[ Contact ]</p>
     <p className="mt-4 text-[18px]">0544-221122<br/>{email}</p>
    </div>
    <nav className="md:col-span-3">
     <p style={{fontFamily:"'Suisse Intl Mono',ui-monospace,monospace"}} className="text-[11px] uppercase tracking-[0.18em] text-[#989084]">[ Our specialties ]</p>
     <div className="mt-4 grid gap-1">{SPECS.map((s,i)=><a key={s} href="#" onMouseEnter={()=>setActive(i)} className="flex items-center gap-3 text-[22px] font-medium tracking-[-0.02em]"><span className="h-3 w-3" style={{background:COLORS[i]}}/>{s}</a>)}</div>
    </nav>
    <nav className="grid content-start gap-1 text-[16px] md:col-span-3">
     <p style={{fontFamily:"'Suisse Intl Mono',ui-monospace,monospace"}} className="mb-3 text-[11px] uppercase tracking-[0.18em] text-[#989084]">[ Our work ]</p>
     {["How we work","Cases","About us","Home of Innovation","Team","Vacancies","Contact"].map(l=><a key={l} href="#" className="hover:text-[#F09490]">{l}</a>)}
    </nav>
    <nav className="grid content-start gap-1 text-[16px] text-[#BAB5AD] md:col-span-2">
     <p style={{fontFamily:"'Suisse Intl Mono',ui-monospace,monospace"}} className="mb-3 text-[11px] uppercase tracking-[0.18em] text-[#989084]">[ Social ]</p>
     {["Instagram","LinkedIn"].map(l=><a key={l} href="#" className="flex items-center gap-1 hover:text-[#FCF9F5]">{l} <ArrowUpRight size={14}/></a>)}
    </nav>
   </div>
   <p className="mt-20 text-[clamp(80px,16vw,230px)] font-medium leading-[0.82] tracking-[-0.055em]">{brand}<sup className="text-[24px]">®</sup></p>
   <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 border-t border-[#4D473D] pt-6 text-[13px] text-[#989084]">
    <span>Privacy policy</span><span>Cookies</span><span>Terms</span><span>Cookie settings</span>
    <span style={{fontFamily:"'Suisse Intl Mono',ui-monospace,monospace"}} className="ml-auto uppercase tracking-[0.16em]">{SPECS[active]}</span>
   </div>
  </div>
 </footer>;
}
