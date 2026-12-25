import { useState } from "react";
import { ArrowUp, Check, Copy } from "lucide-react";

interface SuryaFooterProps { email?: string; brand?: string; }

export default function SuryaFooter({ email = "hello@example.com", brand = "SURYA ADITYA" }: SuryaFooterProps) {
  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(email); } catch {} setCopied(true); };
  return (
    <footer style={{fontFamily:"'Plakat Grotesk','Arial Narrow',Arial,sans-serif"}} className="flex min-h-[720px] flex-col justify-between overflow-hidden bg-[#75FE4F] px-5 pb-6 pt-8 text-[#000000] sm:px-8">
      <div className="mx-auto grid w-full max-w-[1440px] gap-10 text-[12px] font-bold uppercase md:grid-cols-12">
        <nav className="grid content-start gap-2 md:col-span-3"><span className="text-[#000000]/50">Nav.:</span><a href="#">Home</a><a href="#">Projects (15)</a><a href="#">About</a></nav>
        <div className="grid content-start gap-2 md:col-span-3"><span className="text-[#000000]/50">Socials:</span><a href="#">Instagram</a><a href="#">LinkedIn</a><a href="#">Behance</a></div>
        <div className="md:col-span-4"><span className="text-[#000000]/50">Email:</span>
          <button onClick={copy} className="mt-2 flex items-center gap-3 text-left text-[clamp(20px,3vw,36px)] font-bold normal-case leading-none underline decoration-2 underline-offset-4">{email} {copied ? <Check size={22} /> : <Copy size={22} />}</button>
          <p className="mt-3">{copied ? "Copied" : "Click to copy"}</p>
        </div>
        <div className="grid content-start gap-2 md:col-span-2 md:text-right"><span className="text-[#000000]/50">Design:</span><span>Studio Partner</span><a href="#" className="mt-6 inline-flex items-center gap-2 md:justify-end">Back to top <ArrowUp size={16} /></a></div>
      </div>
      <h2 className="mt-24 whitespace-nowrap text-center text-[clamp(54px,13.4vw,200px)] font-bold uppercase leading-[0.78] tracking-[-0.03em]">{brand}</h2>
    </footer>
  );
}
