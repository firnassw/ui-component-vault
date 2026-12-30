import { useState } from "react";
import { Check, Copy } from "lucide-react";

export interface PryzmEmbedProps { headline?: string; body?: string; eyebrow?: string; }

export default function PryzmEmbed({ headline = "Ship it as code, not a video", body = "Export any look as a live background for Framer, React or plain HTML. It stays sharp at any size, fills any shape, and animates without a video file.", eyebrow = "Embed" }: PryzmEmbedProps) {
  const [copied, setCopied] = useState(false);
  const snippet = 'import { PryzmBackground } from "./PryzmBackground";\n\n<PryzmBackground style={{ width: 500, height: 400 }} />';
  return (
    <section className="w-full bg-[#FAFAFA] text-[#0A0A0A]" style={{ fontFamily: "Inter, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto grid max-w-[1440px] items-center gap-[48px] px-[16px] py-[80px] md:px-[40px] md:py-[120px] lg:grid-cols-2">
        <div>
          <p className="mb-[16px] text-[13px] uppercase tracking-[0.2em] text-[#A1A1A1]" style={{ fontFamily: "'Geist Mono', ui-monospace, monospace" }}>{eyebrow}</p>
          <h2 className="text-[clamp(36px,4.6vw,64px)] font-semibold leading-[1.05] tracking-[-0.02em]" style={{ fontFamily: "Poppins, Helvetica, Arial, sans-serif" }}>{headline}</h2>
          <p className="mt-[22px] max-w-[520px] text-[16px] leading-[1.65] text-[#525252]">{body}</p>
          <a href="#" className="mt-[28px] inline-block rounded-[8px] bg-[#0A0A0A] px-[20px] py-[12px] text-[15px] font-medium text-[#FAFAFA] transition hover:bg-[#262626]">Try it in the studio</a>
          <p className="mt-[22px] max-w-[460px] text-[14px] leading-[1.6] text-[#A1A1A1]">The exported component runs live in the browser, at any size, instead of a multi-megabyte video.</p>
        </div>
        <div className="overflow-hidden rounded-[16px] border border-[#E5E5E5] bg-[#0A0A0A]">
          <div className="h-[300px]" style={{ background: "repeating-linear-gradient(90deg,#FE6E00 0 20px,#8f1d04 20px 38px,#2a0a3a 38px 54px)" }} />
          <div className="flex items-center justify-between border-b border-[#262626] px-[20px] py-[12px]">
            <span className="text-[12px] text-[#A1A1A1]" style={{ fontFamily: "'Geist Mono', ui-monospace, monospace" }}>PryzmBackground.tsx · 500 × 400</span>
            <button type="button" onClick={() => setCopied(true)} className="flex items-center gap-[6px] rounded-[6px] bg-[#262626] px-[12px] py-[6px] text-[12px] text-[#FAFAFA] transition hover:bg-[#FAFAFA] hover:text-[#0A0A0A]">
              {copied ? <Check size={13} /> : <Copy size={13} />}{copied ? "Copied" : "Copy"}
            </button>
          </div>
          <pre className="overflow-x-auto px-[20px] py-[18px] text-[13px] leading-[1.7] text-[#E5E5E5]" style={{ fontFamily: "'Geist Mono', ui-monospace, monospace" }}>{snippet}</pre>
        </div>
      </div>
    </section>
  );
}
