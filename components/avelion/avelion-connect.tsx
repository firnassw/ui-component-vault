// Avelion Connect — clean-room rebuild; partner conversation closing call.
import { useState } from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
export type AvelionConnectProps = { eyebrow?: string; email?: string };
const SANS = "'IBM Plex Sans', Arial, Helvetica, sans-serif";
const SERIF = "'Cormorant Garamond', Georgia, serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
export default function AvelionConnect({ eyebrow = "For partners · Let's connect", email = "partners@example.com" }: AvelionConnectProps) {
  const [copied, setCopied] = useState(false);
  return (
    <section className="relative overflow-hidden bg-[#0D0906] text-[#F5F4F1]" style={{ fontFamily: SANS }}>
      <div aria-hidden className="pointer-events-none absolute right-[-15%] top-[-40%] h-[560px] w-[560px] rounded-full opacity-50" style={{ background: "radial-gradient(circle, #8A6B25, transparent 65%)" }} />
      <div className="relative mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.3em] text-[#C9A44D]">{eyebrow}</p>
        <h2 className="mt-8 max-w-[980px] text-[clamp(46px,7vw,96px)] font-medium leading-[1.03]">Good things begin<br />with a <span style={{ fontFamily: SERIF }} className="italic text-[#E8C874]">conversation.</span></h2>
        <div className="mt-14 flex flex-wrap items-center gap-4">
          <button onClick={() => setCopied(true)} className="flex items-center gap-3 rounded-full bg-[#E8C874] px-7 py-4 text-[16px] font-medium text-[#0D0906] transition hover:bg-[#F3DFA2]"><Mail className="h-5 w-5" />{copied ? "Copied — talk soon" : email}<ArrowUpRight className="h-4 w-4" /></button>
          <span className="flex items-center gap-3 rounded-full border border-[#F5F4F1]/25 px-7 py-4 text-[16px]"><Phone className="h-5 w-5 text-[#C9A44D]" />or call the studio</span>
        </div>
        <p style={{ fontFamily: MONO }} className="mt-16 text-[11px] uppercase tracking-[0.35em] text-[#F5F4F1]/45">Performance. Longevity. Access. · Made in Switzerland</p>
      </div>
    </section>
  );
}
