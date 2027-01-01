import { useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
export interface AndreasHeroProps { title?: string; altTitle?: string; body?: string; }
export default function AndreasHero({ title="Designer who ships with", altTitle="Design Engineer who ships", body="Making precise, joyful interfaces and the tools to build them, from first sketch to production, so your team ships and your business grows." }: AndreasHeroProps) {
  const [alt,setAlt]=useState(false);
  return (
    <section className="w-full bg-[#F8F8F8] px-[16px] pb-[72px] pt-[64px] text-[#000000] md:px-[40px] md:pb-[96px] md:pt-[96px]" style={{fontFamily:"'Geist Variable','Inter Variable',Inter,system-ui,sans-serif"}}>
      <div className="mx-auto max-w-[1280px]">
        <p className="flex items-center gap-[8px] text-[13px] font-medium text-[#646464]"><span className="h-[8px] w-[8px] rounded-full bg-[#4C8]"/>Growth-focused design engineer, Europe</p>
        <button onClick={()=>setAlt(!alt)} className="mt-[28px] block text-left" aria-label="Toggle headline">
          <h1 className="max-w-[980px] text-[clamp(44px,8vw,112px)] font-medium leading-[1.02] tracking-[-0.035em]">{alt?altTitle:title} <em className="font-normal" style={{fontFamily:"'TRJN DaVinci',Georgia,serif"}}>{alt?"growth":"vision"}</em></h1>
        </button>
        <div className="mt-[40px] flex flex-col gap-[28px] md:flex-row md:items-end md:justify-between">
          <p className="max-w-[520px] text-[17px] leading-[1.55] text-[#333333]">{body}</p>
          <div className="flex flex-wrap items-center gap-[8px]">
            <span className="rounded-full bg-[#FBF1C0] px-[14px] py-[7px] text-[12px] font-medium text-[#564207]">Design engineering</span>
            <span className="rounded-full bg-[#E0EFFD] px-[14px] py-[7px] text-[12px] font-medium text-[#10406B]">Product design</span>
            <span className="rounded-full bg-[#DAF6E3] px-[14px] py-[7px] text-[12px] font-medium text-[#104A2F]">AI tools</span>
            <a href="#work" className="flex items-center gap-[6px] rounded-full bg-[#000000] px-[18px] py-[10px] text-[13px] font-medium text-[#FFFFFF]">See work<ArrowDown size={14}/></a>
          </div>
        </div>
        <div className="mt-[64px] flex items-center justify-between border-t border-[#E1E1E1] pt-[16px] text-[12px] text-[#9B9B9B]"><span>Tap the headline — two ways to say it</span><span className="flex items-center gap-[4px]">Scroll<ArrowUpRight size={13}/></span></div>
      </div>
    </section>
  );
}
