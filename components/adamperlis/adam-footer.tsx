import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
interface AdamFooterProps { brand?: string; command?: string; }
const SANS="'Inter Variable',Inter,system-ui,sans-serif";
const MONO="'Geist Mono Variable','Geist Mono',ui-monospace,monospace";
const SOCIAL=["LinkedIn","X","GitHub","YouTube"];
export default function AdamFooter({brand="Adam Perlis",command="$ npx start @adamperlis"}:AdamFooterProps){
 const [copied,setCopied]=useState(false);
 const copy=()=>{ try{ navigator.clipboard?.writeText(command.replace("$ ","")); }catch{ /* clipboard unavailable */ } setCopied(true); };
 return <footer style={{fontFamily:SANS}} className="border-t border-[#EBEBE7] bg-[#FFFFFF] px-[clamp(24px,4vw,56px)] py-12 text-[#161615]">
  <div className="mx-auto grid max-w-[1408px] items-start gap-10 md:grid-cols-3">
   <div>
    <p className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#161615] text-[15px] font-semibold text-[#FFFFFF]">A</span><span className="text-[15px] font-medium">{brand}</span></p>
    <p className="mt-4 text-[13px] text-[#8A8A85]">© 2026 {brand}. All rights reserved.</p>
   </div>
   <nav className="flex flex-wrap gap-x-6 gap-y-3 text-[14px] font-medium md:justify-center">
    <a href="#" className="hover:text-[#9B4BDB]">Privacy</a>
    <a href="#" className="hover:text-[#9B4BDB]">How I built this site</a>
    {SOCIAL.map(s=><a key={s} href="#" className="flex items-center gap-1 hover:text-[#9B4BDB]">{s}<ArrowUpRight size={13}/></a>)}
   </nav>
   <button onClick={copy} style={{fontFamily:MONO}} className="flex w-fit items-center gap-3 rounded-full bg-[#161615] px-5 py-3 text-[13px] text-[#FFFFFF] transition hover:bg-[#9B4BDB] md:ml-auto">
    {command}{copied?<Check size={15} className="text-[#F2E97C]"/>:<Copy size={15}/>}
    <span className="sr-only">{copied?"Copied":"Copy command"}</span>
   </button>
  </div>
 </footer>;
}
