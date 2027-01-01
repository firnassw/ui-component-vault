import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
export interface AndreasAboutProps { title?: string; body?: string; }
const VALUES=[
 ["Precision","Interfaces that read in one pass, with nothing decorative left standing."],
 ["Joy","Small moments of delight that make a tool feel made by a person."],
 ["Growth","Design decisions tied to a number the business actually cares about."],
 ["Craft","Taste trained by looking at great work and remaking it."]];
export default function AndreasAbout({ title="Design first, system underneath.", body="A growth-focused design engineer who makes founders' products easy to get, so customers buy and investors say yes, from first sketch to production code." }: AndreasAboutProps) {
  const [open,setOpen]=useState(0);
  return (
    <section className="w-full bg-[#FFFFFF] px-[16px] py-[72px] text-[#000000] md:px-[40px] md:py-[96px]" style={{fontFamily:"'Geist Variable','Inter Variable',Inter,system-ui,sans-serif"}}>
      <div className="mx-auto max-w-[1280px]">
        <p className="text-[13px] font-medium text-[#646464]">About — the story and four values</p>
        <h2 className="mt-[20px] max-w-[860px] text-[clamp(36px,5.5vw,72px)] font-medium leading-[1.08] tracking-[-0.03em]">{title.split(",")[0]}, <em className="font-normal" style={{fontFamily:"'TRJN DaVinci',Georgia,serif"}}>{title.split(",")[1]}</em></h2>
        <p className="mt-[24px] max-w-[560px] text-[16px] leading-[1.6] text-[#333333]">{body}</p>
        <div className="mt-[48px] grid gap-[12px] sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(([name,text],i)=>(
            <button key={name} onClick={()=>setOpen(i)} className={"rounded-[20px] p-[22px] text-left transition "+(open===i?"bg-[#000000] text-[#FFFFFF]":"bg-[#F8F8F8] text-[#000000] hover:bg-[#EFEFEF]")}>
              <span className={"text-[12px] font-medium "+(open===i?"text-[#A3A3A3]":"text-[#9B9B9B]")}>0{i+1}</span>
              <span className="mt-[36px] block text-[20px] font-medium tracking-[-0.02em]">{name}</span>
              <span className={"mt-[8px] block text-[13px] leading-[1.55] "+(open===i?"text-[#E4E4E4]":"text-[#646464]")}>{text}</span>
            </button>))}
        </div>
        <a href="#writing" className="mt-[32px] flex w-fit items-center gap-[6px] text-[14px] font-medium underline decoration-[#CACACA] underline-offset-[4px] hover:decoration-[#000000]">Read the taste notes<ArrowUpRight size={15}/></a>
      </div>
    </section>
  );
}
