// Avelion Footer — clean-room rebuild; dark footer with explore and find-us columns.
import { useState } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
export type AvelionFooterProps = { brand?: string; email?: string };
const SANS = "'IBM Plex Sans', Arial, Helvetica, sans-serif";
const SERIF = "'Cormorant Garamond', Georgia, serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const EXPLORE = ["Collections", "Science", "About", "News & Events", "Let's connect"];
export default function AvelionFooter({ brand = "AVELION", email = "partners@example.com" }: AvelionFooterProps) {
  const [active, setActive] = useState(0);
  return (
    <footer className="bg-[#120D09] text-[#F5F4F1]" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-16 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid gap-12 border-b border-[#F5F4F1]/10 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="flex items-center gap-2"><span className="text-[26px] font-bold text-[#E8C874]">A</span><span style={{ fontFamily: MONO }} className="text-[14px] tracking-[0.35em] text-[#F3DFA2]">{brand}</span></p>
            <p style={{ fontFamily: SERIF }} className="mt-6 max-w-[360px] text-[30px] italic leading-[1.25] text-[#F5F4F1]/80">Precision nutrition for modern longevity.</p>
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="mt-8 flex items-center gap-2 rounded-full border border-[#F5F4F1]/25 px-5 py-3 text-[13px] hover:border-[#E8C874]"><ArrowUp className="h-4 w-4 text-[#C9A44D]" />Back to top</button>
          </div>
          <nav className="lg:col-span-3">
            <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.3em] text-[#C9A44D]">Explore</p>
            <ul className="mt-6 grid gap-3">{EXPLORE.map((l, i) => <li key={l}><button onClick={() => setActive(i)} className={"text-[17px] transition " + (active === i ? "text-[#E8C874]" : "text-[#F5F4F1]/75 hover:text-[#F3DFA2]")}>{l}</button></li>)}</ul>
          </nav>
          <div className="lg:col-span-4">
            <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.3em] text-[#C9A44D]">Find us</p>
            <p className="mt-6 text-[17px] leading-[1.7] text-[#F5F4F1]/75">Studio address<br />St. Gallen, Switzerland</p>
            <a href="#" className="mt-5 inline-flex items-center gap-2 border-b border-[#C9A44D] pb-1 text-[16px] text-[#F3DFA2]">{email}<ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 text-[13px] text-[#F5F4F1]/45">
          <p>© 2026 {brand} — placeholder rebuild</p>
          <p className="flex gap-5"><a href="#" className="hover:text-[#E8C874]">Imprint</a><a href="#" className="hover:text-[#E8C874]">Privacy Policy</a><a href="#" className="hover:text-[#E8C874]">Terms & Conditions</a></p>
        </div>
      </div>
    </footer>
  );
}
