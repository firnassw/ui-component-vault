import { useState } from "react";
import { ArrowUpRight, Inbox, Search, Zap } from "lucide-react";
export interface AndreasWorkProps { title?: string; body?: string; }
const CASES=[
 {tag:"Design engineering",pill:"bg-[#FBF1C0] text-[#564207]",head:"Product prototyping made 90% faster and more traceable for teamwork",meta:"Prototyping tool, own product"},
 {tag:"Product design",pill:"bg-[#E0EFFD] text-[#10406B]",head:"A search bar that cut booking from 9 taps to 4",meta:"Marketplace discovery, two weeks"},
 {tag:"Data visualisation",pill:"bg-[#DAF6E3] text-[#104A2F]",head:"A dashboard redesign readable from across the room",meta:"Energy management, event launch"}];
export default function AndreasWork({ title="Work", body="Case studies, each naming a call." }: AndreasWorkProps) {
  const [active,setActive]=useState(0);
  return (
    <section className="w-full bg-[#FFFFFF] px-[16px] py-[72px] text-[#000000] md:px-[40px] md:py-[96px]" style={{fontFamily:"'Geist Variable','Inter Variable',Inter,system-ui,sans-serif"}}>
      <div className="mx-auto max-w-[1280px]">
        <div className="flex items-end justify-between gap-[16px]"><h2 className="text-[clamp(36px,5vw,64px)] font-medium tracking-[-0.03em]">{title}</h2><p className="pb-[10px] text-[13px] text-[#646464]">{body}</p></div>
        <div className="mt-[40px] flex flex-col gap-[20px]">
          {CASES.map((c,i)=>(
            <article key={c.head} onMouseEnter={()=>setActive(i)} className={"overflow-hidden rounded-[24px] border bg-[#F8F8F8] transition "+(active===i?"border-[#CACACA]":"border-[#EFEFEF]")}>
              <div className="grid md:grid-cols-2">
                <div className="flex min-h-[260px] items-center justify-center bg-[#EFEFEF] p-[24px]">
                  {i===0&&(<div className="w-full max-w-[380px] rounded-[16px] bg-[#FFFFFF] p-[16px] shadow-sm"><p className="flex items-center gap-[8px] text-[13px] font-semibold"><Inbox size={15}/>Inbox <span className="ml-auto rounded-full bg-[#F8F8F8] px-[8px] py-[2px] text-[11px] text-[#646464]">v12</span></p>{["Notes from today's workshop","Receipt for your payment","Feedback on the prototype"].map((r,j)=>(<div key={r} className="mt-[10px] flex items-center gap-[10px] border-t border-[#EFEFEF] pt-[10px] text-[13px]"><span className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-[#FBE5F2] text-[11px] font-semibold text-[#68234D]">{r[0]}</span><span className={j===0?"font-medium":"text-[#646464]"}>{r}</span><span className="ml-auto text-[11px] text-[#9B9B9B]">10:{38-j*5}</span></div>))}</div>)}
                  {i===1&&(<div className="w-full max-w-[380px]"><div className="flex items-center gap-[10px] rounded-full bg-[#FFFFFF] px-[18px] py-[14px] text-[14px] shadow-sm"><Search size={16} className="text-[#9B9B9B]"/>Massage in Lisbon, Saturday<span className="ml-auto rounded-full bg-[#000000] px-[10px] py-[4px] text-[11px] text-[#FFFFFF]">4 taps</span></div><div className="mt-[12px] flex gap-[8px]">{["Near centre","Morning","Top rated"].map(t=>(<span key={t} className="rounded-full bg-[#FFFFFF] px-[12px] py-[6px] text-[12px] text-[#646464]">{t}</span>))}</div></div>)}
                  {i===2&&(<div className="w-full max-w-[380px] rounded-[16px] bg-[#101010] p-[18px] text-[#FAFAFA]"><p className="flex items-center gap-[8px] text-[13px] font-semibold"><Zap size={15}/>Energy flows<span className="ml-auto text-[11px] text-[#A3A3A3]">Online</span></p><div className="mt-[16px] grid grid-cols-3 gap-[10px]">{[["Supply","205.9 MW"],["Output","2,000 kg/h"],["Alarms","0"]].map(([k,v])=>(<div key={k} className="rounded-[12px] bg-[#1C1C1C] p-[12px]"><p className="text-[11px] text-[#A3A3A3]">{k}</p><p className="mt-[4px] text-[15px] font-semibold">{v}</p></div>))}</div><div className="mt-[14px] flex items-end gap-[6px]">{[40,65,52,80,70,92,84].map((h,j)=>(<span key={j} className="flex-1 rounded-t-[4px] bg-[#4C8]" style={{height:h+"px"}}/>))}</div></div>)}
                </div>
                <div className="flex flex-col justify-between gap-[24px] p-[24px] md:p-[36px]">
                  <div><span className={"rounded-full px-[12px] py-[5px] text-[12px] font-medium "+c.pill}>{c.tag}</span>
                  <h3 className="mt-[18px] max-w-[440px] text-[26px] font-medium leading-[1.2] tracking-[-0.02em] md:text-[30px]">{c.head}</h3>
                  <p className="mt-[12px] text-[14px] text-[#646464]">{c.meta}</p></div>
                  <a href="#work" className="flex w-fit items-center gap-[6px] rounded-full bg-[#000000] px-[16px] py-[9px] text-[13px] font-medium text-[#FFFFFF]">View case<ArrowUpRight size={14}/></a>
                </div>
              </div>
            </article>))}
        </div>
      </div>
    </section>
  );
}
