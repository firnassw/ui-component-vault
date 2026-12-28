import { useState } from "react";
import { Pause, Play } from "lucide-react";
interface AdamReelProps { heading?: string; }
const SANS="'Inter Variable',Inter,system-ui,sans-serif";
const MONO="'Geist Mono Variable','Geist Mono',ui-monospace,monospace";
const PANELS=[["Walkie","push-to-talk","#F2E6FC"],["Gaia","baby tracker","#F2E97C"],["Camcorder","retro video","#EFEFEB"],["Zine","publish small","#F5F5F2"],["Transistor","pocket radio","#F2E6FC"],["Clicker","one-button polls","#F2E97C"],["Titan","strength plans","#EFEFEB"],["OpenATS","tiny hiring","#F5F5F2"]];
export default function AdamReel({heading="Reel — apps & clients"}:AdamReelProps){
 const [paused,setPaused]=useState(false);
 const row=[...PANELS,...PANELS];
 return <section style={{fontFamily:SANS}} className="overflow-hidden bg-[#FFFFFF] pb-[clamp(72px,11vh,128px)] pt-6 text-[#161615]">
  <style>{`@keyframes adam-reel{to{transform:translateX(-50%)}}`}</style>
  <div className="mx-auto flex max-w-[1408px] items-center justify-between px-[clamp(24px,4vw,56px)]">
   <h2 style={{fontFamily:MONO}} className="text-[12px] font-normal uppercase tracking-[0.16em] text-[#8A8A85]">{heading}</h2>
   <button onClick={()=>setPaused(!paused)} aria-label={paused?"Play reel":"Pause reel"} className="grid h-10 w-10 place-items-center rounded-full border border-[#EBEBE7] transition hover:bg-[#F5F5F2]">{paused?<Play size={15}/>:<Pause size={15}/>}</button>
  </div>
  <div className="mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)]">
   <div className="flex w-max gap-4 pr-4 [animation:adam-reel_36s_linear_infinite]" style={{animationPlayState:paused?"paused":"running"}}>
    {row.map(([name,tag,tint],i)=><article key={i} aria-hidden={i>=PANELS.length} className="relative aspect-[4/3] w-[280px] shrink-0 overflow-hidden rounded-[28px] p-6 sm:w-[320px]" style={{background:tint}}>
     <span aria-hidden className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#FFFFFF]/80 blur-xl"/>
     <span className="relative block text-[72px] font-medium leading-none tracking-[-0.05em]">{name.charAt(0)}</span>
     <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-3">
      <h3 className="text-[20px] font-medium tracking-[-0.02em]">{name}</h3>
      <span style={{fontFamily:MONO}} className="rounded-full bg-[#FFFFFF] px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-[#8A8A85]">{tag}</span>
     </div>
    </article>)}
   </div>
  </div>
 </section>;
}
