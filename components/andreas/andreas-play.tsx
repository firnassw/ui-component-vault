import { useState } from "react";
import { ArrowUpRight, Compass, Disc3, Trees, Lightbulb, MousePointerClick, Type } from "lucide-react";
export interface AndreasPlayProps { title?: string; body?: string; }
const TILES=[
 {icon:MousePointerClick,label:"A radial menu",kind:"Interaction",bg:"#FBF1C0",ink:"#564207"},
 {icon:Disc3,label:"A fluid CD player",kind:"Interaction",bg:"#E0EFFD",ink:"#10406B"},
 {icon:Lightbulb,label:"A smart home light",kind:"Interaction",bg:"#FFE7D3",ink:"#6A3210"},
 {icon:Trees,label:"Idea Trees",kind:"Interface",bg:"#DAF6E3",ink:"#104A2F"},
 {icon:Type,label:"A typeface from compass and ruler",kind:"Type",bg:"#FBE5F2",ink:"#68234D"},
 {icon:Compass,label:"Mount Fuji as a relief map",kind:"3D",bg:"#EFE9FE",ink:"#442A7B"}];
export default function AndreasPlay({ title="Play", body="Experiments and tools, made to learn in public." }: AndreasPlayProps) {
  const [active,setActive]=useState(0);
  return (
    <section className="w-full bg-[#F8F8F8] px-[16px] py-[72px] text-[#000000] md:px-[40px] md:py-[96px]" style={{fontFamily:"'Geist Variable','Inter Variable',Inter,system-ui,sans-serif"}}>
      <div className="mx-auto max-w-[1280px]">
        <div className="flex items-end justify-between gap-[16px]"><h2 className="text-[clamp(36px,5vw,64px)] font-medium tracking-[-0.03em]">{title}</h2><p className="max-w-[300px] pb-[10px] text-right text-[13px] text-[#646464]">{body}</p></div>
        <div className="mt-[40px] grid grid-cols-2 gap-[12px] lg:grid-cols-3">
          {TILES.map((t,i)=>{const Icon=t.icon;return (
            <button key={t.label} onMouseEnter={()=>setActive(i)} onClick={()=>setActive(i)} className="group overflow-hidden rounded-[20px] bg-[#FFFFFF] text-left transition hover:-translate-y-[2px]">
              <span className="flex h-[150px] items-center justify-center md:h-[190px]" style={{background:t.bg}}><Icon size={52} strokeWidth={1.4} style={{color:t.ink}} className="transition group-hover:scale-110"/></span>
              <span className="flex items-center justify-between gap-[8px] px-[16px] py-[14px]"><span><span className="block text-[14px] font-medium leading-[1.3]">{t.label}</span><span className="mt-[2px] block text-[12px] text-[#9B9B9B]">{t.kind}</span></span><ArrowUpRight size={16} className={active===i?"text-[#000000]":"text-[#CACACA]"}/></span>
            </button>);})}
        </div>
      </div>
    </section>
  );
}
