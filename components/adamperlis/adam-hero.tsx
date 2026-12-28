import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, CornerDownLeft } from "lucide-react";
interface AdamHeroProps { title?: string; intro?: string; cta?: string; }
const SANS="'Inter Variable',Inter,system-ui,sans-serif";
const MONO="'Geist Mono Variable','Geist Mono',ui-monospace,monospace";
const CHECKS=[["designer","15 years leading product design"],["shipped","05 live projects and counting"],["skills","product, brand and code"],["status","open for select work"],["buddy","your partner from idea to launch"]];
const STATS=[["15+","Years leading design"],["05","Live projects"],["16","Talks given"]];
export default function AdamHero({title="Hello, I'm Adam. I design and build apps.",intro="For 15 years I have helped teams turn rough ideas into shipped products. Now I design and build focused apps of my own — and help founders do the same.",cta="Contact"}:AdamHeroProps){
 const [ran,setRan]=useState(false);
 return <section style={{fontFamily:SANS}} className="bg-[#FFFFFF] px-[clamp(24px,4vw,56px)] pb-[clamp(72px,11vh,128px)] pt-10 text-[#161615]">
  <div className="mx-auto grid min-h-[100svh] max-w-[1408px] items-center gap-12 lg:grid-cols-12 lg:gap-10">
   <div className="lg:col-span-5">
    <p style={{fontFamily:MONO}} className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#F2E6FC] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#9B4BDB]"><span className="h-1.5 w-1.5 rounded-full bg-[#9B4BDB]"/>Designer + builder</p>
    <h1 className="max-w-[12ch] text-[clamp(44px,5.2vw,76px)] font-medium leading-[0.98] tracking-[-0.04em]">{title}</h1>
    <p className="mt-7 max-w-[44ch] text-[15px] leading-[1.65] text-[#8A8A85]">{intro}</p>
    <div className="mt-9 flex flex-wrap items-center gap-3">
     <a href="#" className="flex items-center gap-2 rounded-full bg-[#161615] px-6 py-3.5 text-[14px] font-medium text-[#FFFFFF] transition hover:bg-[#9B4BDB]">{cta}<ArrowUpRight size={16}/></a>
     <a href="#" className="flex items-center gap-2 rounded-full border border-[#EBEBE7] px-6 py-3.5 text-[14px] font-medium transition hover:bg-[#F5F5F2]">See the work<ArrowRight size={16}/></a>
    </div>
    <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-[#EBEBE7] pt-6">
     {STATS.map(([v,l])=><div key={l}><dt className="order-2 mt-1 block text-[13px] leading-snug text-[#8A8A85]">{l}</dt><dd className="text-[32px] font-medium leading-none tracking-[-0.03em]">{v}</dd></div>)}
    </dl>
   </div>
   <div className="relative min-h-[560px] overflow-hidden rounded-[36px] bg-[#0B0B0D] text-[#FFFFFF] shadow-[0_40px_100px_rgba(22,22,21,0.22)] lg:col-span-7">
    <div aria-hidden className="absolute inset-0" style={{background:"radial-gradient(620px 400px at 84% 16%, #FFFFFF 0%, #F2E97C 26%, #009DFF 52%, rgba(0,157,255,0) 74%), radial-gradient(560px 560px at 6% 98%, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 62%), radial-gradient(460px 340px at 98% 82%, rgba(155,75,219,0.55) 0%, rgba(155,75,219,0) 70%), linear-gradient(135deg, #161615 0%, #0B0B0D 58%, #161615 100%)"}}/>
    <div aria-hidden className="absolute -right-[140px] -top-[90px] h-[380px] w-[620px] rotate-[24deg] rounded-[50%] opacity-80 blur-2xl" style={{background:"radial-gradient(closest-side, #FFFFFF 0%, #F2E97C 38%, #009DFF 68%, rgba(0,157,255,0) 100%)"}}/>
    <div className="relative z-10 flex min-h-[560px] flex-col p-7 sm:p-10">
     <div className="flex gap-2">{[0,1,2].map(i=><span key={i} className="h-2.5 w-2.5 rounded-full bg-[#FFFFFF]/50"/>)}</div>
     <div style={{fontFamily:MONO}} className="mt-8 space-y-3 text-[13px] leading-relaxed sm:text-[14px]">
      <p>adam@perlis ~ zsh</p>
      <p className="text-[#FFFFFF]/70"># best with sound on</p>
      <p>~ $npx start @adamperlis<span className="ml-1 inline-block h-4 w-2 animate-pulse bg-[#FFFFFF] align-[-2px]"/></p>
     </div>
     <ul style={{fontFamily:MONO}} className={`mt-10 max-w-[440px] space-y-2.5 text-[12.5px] transition-opacity duration-500 sm:text-[13px] ${ran?"opacity-100":"opacity-45"}`}>
      {CHECKS.map(([k,v])=><li key={k} className="flex items-baseline gap-3"><Check size={14} className="shrink-0 translate-y-0.5 text-[#F2E97C]"/><span className="w-[72px] shrink-0 text-[#FFFFFF]/60">{k}</span><span>{v}</span></li>)}
      <li className="flex items-center gap-3 pt-2"><span className={`h-2 w-2 rounded-full ${ran?"bg-[#F2E97C]":"bg-[#FFFFFF]/40"}`}/><span>{ran?"ready — let's build yours":"ready"}</span></li>
     </ul>
     <div className="mt-auto flex items-center justify-between gap-4 rounded-2xl bg-[#FFFFFF] px-5 py-3 text-[13px] text-[#161615]">
      <span className="flex items-center gap-2 text-[#8A8A85]">Press<span className="rounded-md bg-[#EFEFEB] px-2 py-1 font-medium text-[#161615]" style={{fontFamily:MONO}}>return</span>to run</span>
      <button onClick={()=>setRan(!ran)} className="flex items-center gap-2 rounded-full border border-[#EBEBE7] px-4 py-2 font-medium transition hover:bg-[#F2E97C]">{ran?"Reset":"Run"}<CornerDownLeft size={14}/></button>
     </div>
    </div>
   </div>
  </div>
 </section>;
}
