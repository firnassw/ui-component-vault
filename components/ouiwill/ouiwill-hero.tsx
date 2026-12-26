import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
interface OuiWillHeroProps { title?: string; brand?: string; }
export default function OuiWillHero({title="Shaping the next generation of brands that matter.",brand="oui will"}:OuiWillHeroProps){
 const [playing,setPlaying]=useState(false);
 return <section style={{fontFamily:"'Neue Montreal','Helvetica Neue',Arial,sans-serif"}} className="relative overflow-hidden bg-[#060606] px-5 pb-8 pt-5 text-[#FFFFFF] sm:px-10">
  <div className="relative z-10 mx-auto flex max-w-[1440px] items-center justify-between text-[14px]">
   <span className="text-[19px] font-medium tracking-[-0.02em]">{brand}</span>
   <nav className="hidden gap-6 md:flex"><a href="#">Home</a><a href="#">Work</a><a href="#">About</a><a href="#">Careers</a></nav>
   <a href="#" className="flex items-center gap-1">Start Something <ArrowUpRight size={15}/></a>
  </div>
  <div className="relative mx-auto mt-5 flex min-h-[620px] max-w-[1440px] items-center justify-center overflow-hidden bg-[#5E86A8]">
   <div aria-hidden className="absolute inset-0" style={{background:"linear-gradient(180deg,#9FC2DC 0%,#5E86A8 55%,#33546F 100%)"}}/>
   {[0,1,2,3,4,5].map(i=><span key={i} aria-hidden className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-t-full border border-[#D9EAF4]" style={{width:1180-i*150,height:760-i*96,opacity:0.28+i*0.11,borderWidth:26-i*3}}/>)}
   <span aria-hidden className="absolute left-1/2 top-[54%] h-[240px] w-[240px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[34px] border-[#ECECEC] shadow-2xl" style={{transform:"translate(-50%,-50%) rotate(-18deg) scaleY(0.92)"}}/>
   <h1 className="relative z-10 max-w-[760px] px-6 text-center text-[clamp(38px,5.4vw,72px)] font-medium leading-[1.04] tracking-[-0.035em]">{title}</h1>
   <button onClick={()=>setPlaying(!playing)} className="absolute bottom-6 left-6 z-10 flex items-center gap-3 text-[14px]"><span className="grid h-11 w-11 place-items-center rounded-full border border-[#FFFFFF]"><Play size={16}/></span>{playing?"Pause Showreel":"Play Showreel"}</button>
   <span style={{fontFamily:"'PP Neue Montreal Mono',ui-monospace,monospace"}} className="absolute bottom-8 right-6 z-10 hidden text-[11px] uppercase tracking-[0.18em] sm:block">Brand Transformation</span>
  </div>
 </section>;
}
