import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
export interface AndreasFooterProps { title?: string; email?: string; }
export default function AndreasFooter({ title="To work together, say hello.", email="hello@example.com" }: AndreasFooterProps) {
  const [copied,setCopied]=useState(false);
  return (
    <footer className="w-full bg-[#000000] px-[16px] pb-[32px] pt-[72px] text-[#FAFAFA] md:px-[40px] md:pt-[96px]" style={{fontFamily:"'Geist Variable','Inter Variable',Inter,system-ui,sans-serif"}}>
      <div className="mx-auto max-w-[1280px]">
        <nav className="flex flex-wrap gap-[8px]">{["Work","About","Writing","Play"].map(l=>(<a key={l} href={"#"+l.toLowerCase()} className="rounded-full bg-[#1C1C1C] px-[16px] py-[8px] text-[13px] font-medium text-[#E4E4E4] transition hover:bg-[#333333]">{l}</a>))}</nav>
        <h2 className="mt-[40px] max-w-[820px] text-[clamp(40px,6.5vw,88px)] font-medium leading-[1.05] tracking-[-0.035em]">{title}</h2>
        <div className="mt-[36px] flex flex-wrap items-center gap-[10px]">
          <button onClick={()=>setCopied(true)} className="flex items-center gap-[8px] rounded-full bg-[#FAFAFA] px-[20px] py-[12px] text-[14px] font-medium text-[#000000]">{copied?<Check size={15}/>:<Copy size={15}/>}{copied?"Copied":email}</button>
          <a href="#contact" className="flex items-center gap-[6px] rounded-full border border-[#333333] px-[20px] py-[12px] text-[14px] font-medium text-[#FAFAFA] transition hover:bg-[#1C1C1C]">Book a call<ArrowUpRight size={15}/></a>
        </div>
        <div className="mt-[72px] flex flex-col gap-[12px] border-t border-[#1C1C1C] pt-[20px] text-[12px] text-[#A3A3A3] md:flex-row md:items-center md:justify-between">
          <span>Design engineer, Europe — precise, joyful interfaces.</span>
          <span className="flex gap-[16px]">{["LinkedIn","X","GitHub","Instagram","Medium"].map(s=>(<a key={s} href="#contact" className="transition hover:text-[#FAFAFA]">{s}</a>))}</span>
        </div>
      </div>
    </footer>
  );
}
