import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
interface NiiceSpecialtiesProps { heading?: string; }
const SPECS=[
 {name:"Brand",light:"#F09490",dark:"#6B2028",copy:"A strong identity and visual execution make every future choice easier — for your business, marketing, tech, culture and content."},
 {name:"Change",light:"#DCC58C",dark:"#67501E",copy:"Change only lands when your people move with it. We bring them along and keep steering until change becomes a habit."},
 {name:"Content",light:"#E6D3FE",dark:"#3C2E50",copy:"Authentic content matters more every day, from brand movies and socials to portrait photography and campaign material."},
 {name:"Marketing",light:"#B8C4A6",dark:"#3E4433",copy:"Exceeding goals takes marketing that looks further than the click and tests innovations straight away."},
 {name:"Tech",light:"#C4CBDE",dark:"#4A5766",copy:"Smart AI solutions, custom software and scalable platforms, so your company is ready for the future."},
];
export default function NiiceSpecialties({heading="Dare to evolve"}:NiiceSpecialtiesProps){
 const [open,setOpen]=useState(0);
 return <section style={{fontFamily:"'Suisse Intl','Helvetica Neue',Arial,sans-serif"}} className="bg-[#FCF9F5] px-5 py-20 text-[#353027] sm:px-10 sm:py-28">
  <div className="mx-auto max-w-[1440px]">
   <p style={{fontFamily:"'Suisse Intl Mono',ui-monospace,monospace"}} className="text-[11px] uppercase tracking-[0.18em] text-[#6C665B]">[ Dare to evolve ]</p>
   <h2 className="mt-6 max-w-[900px] text-[clamp(36px,5.4vw,76px)] font-medium leading-[1.02] tracking-[-0.04em]">{heading} — beautiful companies win by staying in motion.</h2>
   <div className="mt-14">
    {SPECS.map((s,i)=><div key={s.name} className="border-t border-[#E8E5E0]" style={{background:open===i?s.light:"transparent"}}>
     <button onClick={()=>setOpen(open===i?-1:i)} className="grid w-full grid-cols-[52px_1fr_28px] items-center gap-3 px-2 py-6 text-left sm:px-5">
      <span className="text-[12px]" style={{fontFamily:"'Suisse Intl Mono',ui-monospace,monospace",color:s.dark}}>0{i+1}</span>
      <span className="text-[clamp(30px,4.6vw,60px)] font-medium leading-none tracking-[-0.035em]">{s.name}</span>
      <Plus size={22} className={open===i?"rotate-45 transition":"transition"}/>
     </button>
     {open===i&&<div className="grid gap-6 px-2 pb-8 sm:px-5 md:grid-cols-12">
      <p className="max-w-[640px] text-[18px] leading-[1.55] md:col-span-8 md:col-start-2">{s.copy}</p>
      <a href="#" className="flex items-start gap-1 text-[15px] font-medium md:col-span-3">View specialty {s.name.toLowerCase()} <ArrowUpRight size={16}/></a>
     </div>}
    </div>)}
   </div>
  </div>
 </section>;
}
