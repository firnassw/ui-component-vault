import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";

interface UzuFooterProps { email?: string; tagline?: string; }

export default function UzuFooter({ email = "contact@example.com", tagline = "A Creative Label for Thoughtful Ideas and Bold Expressions." }: UzuFooterProps) {
  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(email); } catch {} setCopied(true); };
  return (
    <footer style={{fontFamily:"'Neue Haas Grotesk Display','Helvetica Neue',Arial,sans-serif"}} className="overflow-hidden bg-[#020305] px-5 pb-8 pt-16 text-[#F2F2F2] sm:px-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-12 md:grid-cols-12">
          <nav className="grid content-start gap-2 text-[13px] font-bold uppercase tracking-[0.14em] md:col-span-3">
            {["Home", "Selected", "Studio", "Gyangyan", "Archive", "Contact"].map(l => <a key={l} href="#" className="hover:text-[#FF3C64]">{l}</a>)}
          </nav>
          <div className="md:col-span-6">
            <p style={{fontFamily:"'PP Eiko',Georgia,serif"}} className="max-w-[560px] text-[clamp(28px,4vw,52px)] leading-[1.12]">{tagline}</p>
            <button onClick={copy} className="mt-8 flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.14em]">( {copied ? "Copied" : "Copy address"} {copied ? <Check size={16} className="text-[#FF3C64]" /> : <Copy size={16} />} )</button>
          </div>
          <div className="grid content-start gap-3 text-[12px] uppercase tracking-[0.14em] text-[#D1D1D1] md:col-span-3 md:text-right">
            <span>JP / EN</span><a href="#" className="inline-flex items-center gap-1 md:justify-end">Privacy policy <ArrowUpRight size={14} className="text-[#FF3C64]" /></a><span>Index</span>
          </div>
        </div>
        <div className="mt-20 flex items-end justify-between gap-6">
          <span className="text-[clamp(90px,20vw,300px)] font-bold leading-[0.78] tracking-[-0.05em]">UZU<span className="text-[#FF3C64]">.</span></span>
          <span aria-hidden className="mb-4 hidden h-[120px] w-[120px] rounded-full border border-[#FF3C64] md:block" style={{boxShadow: "inset 0 0 0 18px #020305, inset 0 0 0 19px #D1D1D1, inset 0 0 0 38px #020305, inset 0 0 0 39px #3C3C3C"}} />
        </div>
        <p className="mt-8 border-t border-[#3C3C3C] pt-4 text-[11px] uppercase tracking-[0.14em] text-[#6A6A6A]">Copyright © 2026 UZU Inc. All rights reserved.</p>
      </div>
    </footer>
  );
}
