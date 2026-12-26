import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
interface OuiWillFooterProps { title?: string; email?: string; }
export default function OuiWillFooter({title="Shaping the next generation of brands that matter",email="hello@studio.example"}:OuiWillFooterProps){
 const [copied,setCopied]=useState(false);
 return <footer style={{fontFamily:"'Neue Montreal','Helvetica Neue',Arial,sans-serif"}} className="bg-[#060606] px-5 pb-8 pt-20 text-[#ECECEC] sm:px-10 sm:pt-28">
  <div className="mx-auto max-w-[1440px]">
   <p style={{fontFamily:"'PP Neue Montreal Mono',ui-monospace,monospace"}} className="text-[11px] uppercase tracking-[0.2em] text-[#878787]">Start Something</p>
   <h2 className="mt-8 max-w-[1080px] text-[clamp(40px,6.4vw,92px)] font-medium leading-[1.02] tracking-[-0.04em]">{title}</h2>
   <button onClick={()=>setCopied(true)} className="mt-12 flex items-center gap-3 border-b border-[#ECECEC] pb-3 text-[clamp(20px,3vw,34px)] font-medium tracking-[-0.02em]">
    Let’s talk : {email} {copied?<Check size={22} className="text-[#33FF96]"/>:<Copy size={20} className="text-[#878787]"/>}
   </button>
   <div className="mt-20 grid gap-10 border-t border-[#6B6C68] pt-10 text-[14px] sm:grid-cols-4">
    <nav className="grid content-start gap-2">{["Home","Work","About","Contact"].map(l=><a key={l} href="#" className="hover:text-[#FFFFFF]">{l}</a>)}</nav>
    <nav className="grid content-start gap-2 text-[#878787]">{["Awwwards","Instagram","LinkedIn","Behance"].map(l=><a key={l} href="#" className="flex items-center gap-1 hover:text-[#FFFFFF]">{l} <ArrowUpRight size={13}/></a>)}</nav>
    <p className="text-[#878787]">San Diego<br/>Paris</p>
    <p className="text-[#878787] sm:text-right">Terms & Conditions<br/>Privacy Policy</p>
   </div>
   <p className="mt-16 text-[clamp(64px,13vw,190px)] font-medium leading-[0.85] tracking-[-0.05em] text-[#ECECEC]">oui will</p>
  </div>
 </footer>;
}
