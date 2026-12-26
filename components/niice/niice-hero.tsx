import { useState } from "react";
import { ArrowDown, Menu } from "lucide-react";
interface NiiceHeroProps { title?: string; subtitle?: string; }
const SPECS=["Brand","Change","Content","Marketing","Tech"];
const COLORS=["#F09490","#DCC58C","#E6D3FE","#B8C4A6","#C4CBDE"];
export default function NiiceHero({title="Dare to evolve your business",subtitle="Deploy the specialties you need in order to change"}:NiiceHeroProps){
 const [active,setActive]=useState(0);
 return <section style={{fontFamily:"'Suisse Intl','Helvetica Neue',Arial,sans-serif"}} className="relative overflow-hidden bg-[#353027] px-5 pb-16 pt-5 text-[#FCF9F5] sm:px-10">
  <div className="mx-auto grid max-w-[1440px] grid-cols-2 items-start md:grid-cols-12">
   <span className="text-[26px] font-medium leading-none tracking-[-0.04em] md:col-span-4">niice<sup className="text-[11px]">®</sup></span>
   <nav className="hidden text-[14px] leading-[1.35] md:col-span-5 md:block">{SPECS.map((s,i)=><a key={s} href="#" onMouseEnter={()=>setActive(i)} className={active===i?"block text-[#F09490]":"block"}>{s}</a>)}</nav>
   <div className="flex items-start justify-end gap-8 md:col-span-3"><a href="#" className="text-[14px]">Contact</a>
    <span className="grid h-10 w-10 place-items-center bg-[#413C32]"><Menu size={18}/></span></div>
  </div>
  <div className="mx-auto grid min-h-[560px] max-w-[1440px] content-end gap-10 pt-24 md:grid-cols-12">
   <div className="md:col-span-9 md:col-start-4">
    <h1 className="max-w-[820px] text-[clamp(52px,8vw,118px)] font-medium leading-[0.98] tracking-[-0.045em]">{title}<sup className="text-[22px]">®</sup></h1>
    <p className="mt-8 max-w-[520px] text-[clamp(20px,2.6vw,32px)] leading-[1.2] tracking-[-0.02em] text-[#BAB5AD]">{subtitle}</p>
   </div>
  </div>
  <div aria-hidden className="absolute bottom-16 right-5 grid w-7 sm:right-10">{COLORS.map(c=><span key={c} className="h-9" style={{background:c}}/>)}</div>
  <p style={{fontFamily:"'Suisse Intl Mono',ui-monospace,monospace"}} className="mx-auto mt-14 flex max-w-[1440px] items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#989084]"><ArrowDown size={14}/> Scroll — X:0 Y:0</p>
 </section>;
}
