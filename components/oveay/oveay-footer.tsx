import { useState } from "react";
import { ArrowUp } from "lucide-react";
export interface OveayFooterProps { text?: string; }
export default function OveayFooter({ text = "All Rights Reserved" }: OveayFooterProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <footer className="relative w-full border-t border-[#FFFFFF]/15 bg-[#000000] px-[7px] py-[7px] text-[#FFFFFF]" style={{fontFamily:"Inter,'Suisse Intl',system-ui,sans-serif"}}>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#0A0A0A,#000000)]" />
      <div className="relative flex items-center justify-end md:justify-center">
        <p className="whitespace-nowrap text-[10px] font-semibold uppercase leading-[0.9] tracking-[-0.05em]">{text}</p>
        <button aria-label="Back to top" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="absolute left-[0px] flex md:left-auto md:right-[0px] h-[24px] w-[24px] items-center justify-center rounded-full border border-[#FFFFFF]/30 transition hover:border-[#FFFFFF]" style={{ transform: hovered ? "translateY(-2px)" : "none" }}><ArrowUp size={13} /></button>
      </div>
    </footer>
  );
}
