import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
interface OuiWillWorkProps { heading?: string; count?: string; }
const PROJECTS=[
 {name:"Orbit Ring",tags:["Brand Strategy & Identity","Website Experience","Art Direction","CGI & Animation"],bg:"#5E86A8"},
 {name:"Volt Motors",tags:["Brand Strategy & Identity","Website Experience","CGI & Animation","Pre-order System"],bg:"#060606"},
 {name:"Pebble Audio",tags:["Brand Strategy","Visual Identity","Website Experience","App Experience"],bg:"#D9D9D9"},
 {name:"Hyperframe",tags:["Brand Identity","Visual Identity","Website Experience","CGI & Animation"],bg:"#E94560"},
 {name:"Arsa AI",tags:["Brand Identity","Product Design"],bg:"#33FF96"},
];
export default function OuiWillWork({heading="Selected Work",count="( 06 )"}:OuiWillWorkProps){
 const [active,setActive]=useState(0);
 return <section style={{fontFamily:"'Neue Montreal','Helvetica Neue',Arial,sans-serif"}} className="bg-[#060606] px-5 py-20 text-[#ECECEC] sm:px-10 sm:py-28">
  <div className="mx-auto max-w-[1440px]">
   <div className="flex items-end justify-between border-b border-[#6B6C68] pb-6">
    <h2 className="text-[clamp(36px,5vw,68px)] font-medium leading-none tracking-[-0.035em]">{heading}</h2>
    <a href="#" className="flex items-center gap-1 text-[14px]">View all <ArrowUpRight size={15}/></a>
   </div>
   <div className="grid gap-10 pt-10 lg:grid-cols-12">
    <div className="relative min-h-[420px] overflow-hidden lg:col-span-7" style={{background:PROJECTS[active].bg}}>
     <span aria-hidden className="absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[36px] border-[#FFFFFF] opacity-80"/>
     <span style={{fontFamily:"'PP Neue Montreal Mono',ui-monospace,monospace"}} className="absolute bottom-5 left-5 text-[11px] uppercase tracking-[0.18em] text-[#FFFFFF]">{PROJECTS[active].name}</span>
    </div>
    <ul className="lg:col-span-5">
     {PROJECTS.map((p,i)=><li key={p.name} className="border-b border-[#6B6C68]">
      <button onMouseEnter={()=>setActive(i)} onClick={()=>setActive(i)} className="grid w-full grid-cols-[44px_1fr_24px] items-start gap-3 py-5 text-left">
       <span style={{fontFamily:"'PP Neue Montreal Mono',ui-monospace,monospace"}} className="pt-2 text-[11px] text-[#878787]">0{i+1}</span>
       <span><span className={`block text-[clamp(26px,3vw,40px)] font-medium leading-none tracking-[-0.03em] ${active===i?"text-[#FFFFFF]":"text-[#878787]"}`}>{p.name}</span>
       <span className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-[#9F9F9F]">{p.tags.map(t=><span key={t}>{t}</span>)}</span></span>
       <ArrowUpRight size={18} className={active===i?"text-[#FFFFFF]":"text-[#6B6C68]"}/>
      </button></li>)}
    </ul>
   </div>
   <button className="mt-12 flex items-center gap-3 text-[15px] font-medium"><Plus size={18}/> More Work <span style={{fontFamily:"'PP Neue Montreal Mono',ui-monospace,monospace"}} className="text-[12px] text-[#878787]">{count}</span></button>
  </div>
 </section>;
}
