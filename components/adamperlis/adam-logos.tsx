import { useState } from "react";
import { Asterisk, Pause, Play } from "lucide-react";
interface AdamLogosProps { heading?: string; }
const SANS="'Inter Variable',Inter,system-ui,sans-serif";
const NAMES=["Google","Verizon","Time Inc.","Microsoft","Amazon","Airbnb","LG","Working Not Working","Wish","Chief","BASIC/DEPT®"];
export default function AdamLogos({heading="Everyone I've worked with"}:AdamLogosProps){
 const [paused,setPaused]=useState(false);
 const row=[...NAMES,...NAMES];
 return <section style={{fontFamily:SANS}} className="overflow-hidden border-y border-[#EBEBE7] bg-[#FFFFFF] py-14 text-[#161615]">
  <style>{`@keyframes adam-logos{to{transform:translateX(-50%)}}`}</style>
  <div className="mx-auto flex max-w-[1408px] items-center justify-between px-[clamp(24px,4vw,56px)]">
   <h2 className="text-[15px] font-medium text-[#8A8A85]">{heading}</h2>
   <button onClick={()=>setPaused(!paused)} aria-label={paused?"Play logo train":"Pause logo train"} className="grid h-9 w-9 place-items-center rounded-full border border-[#EBEBE7] transition hover:bg-[#F5F5F2]">{paused?<Play size={14}/>:<Pause size={14}/>}</button>
  </div>
  <div className="mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
   <div className="flex w-max items-center gap-10 pr-10 [animation:adam-logos_30s_linear_infinite]" style={{animationPlayState:paused?"paused":"running"}}>
    {row.map((n,i)=><span key={i} aria-hidden={i>=NAMES.length} className="flex shrink-0 items-center gap-10">
     <span className={`whitespace-nowrap text-[28px] tracking-[-0.03em] ${i%3===0?"font-semibold text-[#161615]":i%3===1?"font-medium text-[#8A8A85]":"font-medium text-[#C6C6C0]"}`}>{n}</span>
     <Asterisk size={20} className="shrink-0 text-[#9B4BDB]"/>
    </span>)}
   </div>
  </div>
 </section>;
}
